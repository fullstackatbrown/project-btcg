import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { cosmic } from "@/lib/cosmic";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const email = typeof body?.email === "string"
            ? body.email.trim().toLowerCase()
            : "";

        if (
            email.length > 254 ||
            !/^[^@\s]+@brown\.edu$/i.test(email)
        ) {
            return NextResponse.json(
                { error: "Please use your Brown email (@brown.edu)." },
                { status: 400 }
            );
        }

        if (
            !process.env.COSMIC_WRITE_KEY ||
            !process.env.COSMIC_READ_KEY ||
            !process.env.COSMIC_BUCKET_SLUG
        ) {
            return NextResponse.json(
                { error: "Missing Cosmic configuration." },
                { status: 503 }
            );
        }

        const id = createHash("sha256")
            .update(email)
            .digest("hex");

        const slug = `subscriber-${id}`;

        try {
            await cosmic.objects.insertOne({
                title: email,
                slug,
                type: "subscribers",
                status: "draft",
                metadata: {
                    email,
                },
            });

            return NextResponse.json({ success: true });
        } catch {
            try {
                const { object } = await cosmic.objects
                    .findOne({
                        type: "subscribers",
                        slug,
                    })
                    .status("any")
                    .props("id,metadata");

                if (object?.metadata?.email === email) {
                    return NextResponse.json({ success: true });
                }
            } catch {
                console.error("Could not verify existing subscriber.");
            }

            return NextResponse.json(
                { error: "Unable to subscribe. Please try again." },
                { status: 500 }
            );
        }
    } catch {
        return NextResponse.json(
            { error: "Invalid request." },
            { status: 400 }
        );
    }
}