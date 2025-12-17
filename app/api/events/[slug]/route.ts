import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(request: Request, { params }: { params: { slug: string } }) {
    const { slug } = params;
    try {
        const event = await prisma.event.findFirst({ where: { slug } });
        if (!event) {
            return NextResponse.json(
                { message: "Event not found." },
                { status: 404 }
            );
        }
        return NextResponse.json({ event }, { status: 200 });
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            {
                message: "Failed to fetch event.",
                error: e instanceof Error ? e.message : "Unknown",
            },
            { status: 500 }
        );
    }
}