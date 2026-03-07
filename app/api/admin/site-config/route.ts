import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

// GET all site config
export async function GET() {
    const { data, error } = await supabaseAdmin
        .from("itna_site_config")
        .select("*")
        .order("section");

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// PUT update one config key
export async function PUT(req: NextRequest) {
    const { key, value } = await req.json();
    const { data, error } = await supabaseAdmin
        .from("itna_site_config")
        .update({ value })
        .eq("key", key)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}
