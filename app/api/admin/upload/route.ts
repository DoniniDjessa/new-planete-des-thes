import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        const { name, type } = file;

        // Generate a unique filename to avoid collisions
        const fileExtension = name.split('.').pop() || 'webp';
        const timestamp = new Date().getTime();
        const randomString = Math.random().toString(36).substring(2, 8);
        const uniqueFileName = `${timestamp}-${randomString}.${fileExtension}`;

        // Path within the bucket
        const filePath = `produits/${uniqueFileName}`;

        // Read file as ArrayBuffer for uploading
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload to Supabase Storage using Admin Client (bypasses RLS)
        const { data, error } = await supabaseAdmin.storage
            .from("itna-bucket")
            .upload(filePath, buffer, {
                contentType: type || 'image/webp',
                cacheControl: '3600',
                upsert: false // Don't allow overwriting existing files
            });

        if (error) {
            console.error("Supabase Storage Error:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        // Get the public URL
        const { data: publicUrlData } = supabaseAdmin.storage
            .from("itna-bucket")
            .getPublicUrl(filePath);

        return NextResponse.json({
            success: true,
            url: publicUrlData.publicUrl
        });

    } catch (error: any) {
        console.error("Upload Error:", error);
        return NextResponse.json(
            { error: error.message || "Something went wrong during upload" },
            { status: 500 }
        );
    }
}
