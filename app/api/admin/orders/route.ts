import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

// GET all orders
export async function GET() {
    const { data, error } = await supabaseAdmin
        .from("itna_orders")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// PUT update order (e.g. status change)
export async function PUT(req: NextRequest) {
    const { id, ...rest } = await req.json();
    const { data, error } = await supabaseAdmin
        .from("itna_orders")
        .update(rest)
        .eq("id", id)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
}

// DELETE order
export async function DELETE(req: NextRequest) {
    const { id } = await req.json();
    const { error } = await supabaseAdmin
        .from("itna_orders")
        .delete()
        .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
