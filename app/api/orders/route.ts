import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { customer_name, customer_phone, customer_email, address, notes, total, items } = body;

        if (!customer_name || !customer_phone || !address || !items || items.length === 0) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const { data, error } = await supabaseAdmin
            .from("itna_orders")
            .insert({
                customer_name,
                customer_phone,
                customer_email: customer_email || "",
                address,
                notes: notes || "",
                total,
                items,
                status: "pending"
            })
            .select()
            .single();

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, order: data });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
