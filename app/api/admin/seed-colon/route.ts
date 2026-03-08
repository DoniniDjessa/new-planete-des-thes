import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
    const { error } = await supabaseAdmin.from("itna_site_config").upsert([
        { key: 'colon_title', value: 'Libérez votre corps des toxines accumulées.', label: 'Titre principal', section: 'colon' },
        { key: 'colon_desc', value: 'Une solution 100% naturelle pour nettoyer votre colon en profondeur, éliminer les toxines accumulées et retrouver un ventre plat et une digestion légère en quelques jours seulement.', label: 'Description', section: 'colon' },
        { key: 'colon_price', value: '15000', label: 'Prix de vente (Fcfa)', section: 'colon' },
        { key: 'colon_old_price', value: '20000', label: 'Ancien prix (Fcfa)', section: 'colon' },
        { key: 'colon_symptoms', value: 'Ballonnements, Constipation, Fatigue chronique, Prise de poids, Teint terne', label: 'Symptômes ciblés', section: 'colon' },
        { key: 'colon_ingredients', value: 'Sené, Romarin, Menthe poivrée, Badiange', label: 'Ingrédients 100% naturels', section: 'colon' },
        { key: 'colon_reviews_count', value: '128', label: 'Nombre d\'avis clients', section: 'colon' }
    ], { onConflict: 'key' });

    if (error) return NextResponse.json({ error: error.message });
    return NextResponse.json({ success: true });
}
