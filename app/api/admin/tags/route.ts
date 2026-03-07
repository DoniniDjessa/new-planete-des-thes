import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

// GET all tags (optionally filter by type)
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    let query = supabaseAdmin.from("itna_tags").select("*").order("name");
    if (type) query = query.eq("type", type);

    const { data, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// POST create tag
export async function POST(req: NextRequest) {
    const { type, name } = await req.json();
    if (!type || !name || !["ingredient", "symptom", "maladie"].includes(type)) {
        return NextResponse.json({ error: "type must be ingredient, symptom or maladie and name required" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
        .from("itna_tags")
        .insert({ type, name: name.trim() })
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// DELETE tag
export async function DELETE(req: NextRequest) {
    const { id } = await req.json();
    const { error } = await supabaseAdmin
        .from("itna_tags")
        .delete()
        .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
