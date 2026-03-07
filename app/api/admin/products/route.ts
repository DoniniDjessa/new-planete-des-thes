import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

// GET all products
export async function GET() {
    const { data, error } = await supabaseAdmin
        .from("itna_products")
        .select("*")
        .order("id");

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// POST create product
export async function POST(req: NextRequest) {
    const body = await req.json();
    const { data, error } = await supabaseAdmin
        .from("itna_products")
        .insert(body)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// PUT update product
export async function PUT(req: NextRequest) {
    const { id, ...rest } = await req.json();
    const { data, error } = await supabaseAdmin
        .from("itna_products")
        .update(rest)
        .eq("id", id)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// DELETE product
export async function DELETE(req: NextRequest) {
    const { id } = await req.json();
    const { error } = await supabaseAdmin
        .from("itna_products")
        .delete()
        .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
