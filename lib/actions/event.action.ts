"use server";
import { prisma } from "@/lib/prisma";

export const getSimilarEventsBySlug = async (slug: string) => {
    try {
        const event = await prisma.event.findFirst({
            where: { slug },
            select: { tags: true },
        });
        if (!event || event.tags.length === 0) {
            return [];
        }

        return await prisma.event.findMany({
            where: {
                slug: { not: slug },
                tags: {
                    array_contains: event.tags,
                },
            },
        });
    } catch (e) {
        console.error(e);
        return [];
    }
}