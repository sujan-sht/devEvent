import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";
import { promises as fsPromises } from "fs";
import { v4 as uuid } from "uuid";

function generateSlug(title: string) {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const imageFile = formData.get("image") as File;

        // Check file
        if (!imageFile || imageFile.size === 0) {
            return NextResponse.json(
                { message: "Image file is required." },
                { status: 400 }
            );
        }

        // Generate unique filename
        const ext = imageFile.name.split(".").pop();
        const filename = `${uuid()}.${ext}`;

        // Ensure upload folder exists
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        await fsPromises.mkdir(uploadDir, { recursive: true });

        // Convert file to buffer and save
        const arrayBuffer = await imageFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const savePath = path.join(uploadDir, filename);

        await fsPromises.writeFile(savePath, buffer);
        console.log("File saved successfully:", savePath);

        // Parse other form data
        let eventData;
        try {
            eventData = Object.fromEntries(formData.entries());
        } catch (e) {
            return NextResponse.json(
                { message: "Invalid form data." },
                { status: 400 }
            );
        }

        // Generate slug
        if (!eventData.title) {
            return NextResponse.json({ message: "Title is required." }, { status: 400 });
        }
        const slug = generateSlug(eventData.title as string);
        const existingEvent = await prisma.event.findUnique({ where: { slug } });
        if (existingEvent) {
            return NextResponse.json(
                { message: "An event with this title already exists." },
                { status: 400 }
            );
        }
        // Create DB entry
        const createdEvent = await prisma.event.create({
            data: {
                ...eventData,
                slug,
                image: `/uploads/${filename}`,
                agenda: eventData.agenda ? JSON.parse(eventData.agenda as string) : [],
                tags: eventData.tags ? JSON.parse(eventData.tags as string) : [],
                updatedAt: new Date(),
            },
        });

        return NextResponse.json(
            { message: "Event created successfully.", event: createdEvent },
            { status: 201 }
        );
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            {
                message: "Failed to create event.",
                error: e instanceof Error ? e.message : "Unknown",
            },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json({ events }, { status: 200 });
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            {
                message: "Failed to fetch events.",
                error: e instanceof Error ? e.message : "Unknown",
            },
            { status: 500 }
        );
    }
}
