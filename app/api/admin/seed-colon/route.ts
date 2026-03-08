import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
    const { error } = await supabaseAdmin.from("itna_site_config").upsert([
        { key: 'colon_title', value: 'Libérez votre corps des toxines accumulées.', label: 'Titre principal', section: 'colon' },
        { key: 'colon_desc', value: 'Une solution 100% naturelle...', label: 'Description', section: 'colon' },
        { key: 'colon_price', value: '15000', label: 'Prix de vente (Fcfa)', section: 'colon' },
        { key: 'colon_old_price', value: '20000', label: 'Ancien prix (Fcfa)', section: 'colon' },
        { key: 'colon_symptoms', value: 'Ballonnements, Constipation, Fatigue chronique, Prise de poids, Teint terne', label: 'Symptômes ciblés', section: 'colon' },
        { key: 'colon_ingredients', value: 'Sené, Romarin, Menthe poivrée, Badiange', label: 'Ingrédients', section: 'colon' },
        { key: 'colon_reviews_count', value: '128', label: "Nombre d'avis", section: 'colon' },

        { key: 'colon_color_bg', value: '#FFFFFF', label: 'Couleur de fond (ex: #FFFFFF)', section: 'colon' },
        { key: 'colon_color_text', value: '#1F2937', label: 'Couleur du texte (ex: #1F2937)', section: 'colon' },

        { key: 'colon_blog_title1', value: 'Pourquoi est-il crucial de nettoyer son côlon ?', label: 'Titre Blog 1', section: 'colon' },
        { key: 'colon_blog_text1', value: 'Notre système digestif accumule avec le temps des toxines et des déchets. Ces résidus ralentissent le métabolisme, affectent notre humeur et baissent notre énergie globale.', label: 'Paragraphe Blog 1', section: 'colon' },
        { key: 'colon_blog_image1', value: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80', label: 'Image Blog 1 (URL)', section: 'colon' },

        { key: 'colon_blog_title2', value: 'Retrouvez votre vitalité naturelle', label: 'Titre Blog 2', section: 'colon' },
        { key: 'colon_blog_text2', value: 'En éliminant ces toxines, vous relancez votre métabolisme. Vous ressentirez une légèreté instantanée, un ventre plat et une énergie décuplée au quotidien.', label: 'Paragraphe Blog 2', section: 'colon' },
        { key: 'colon_blog_image2', value: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80', label: 'Image Blog 2 (URL)', section: 'colon' },

        { key: 'colon_cards_title', value: 'Les 3 bénéfices majeurs', label: 'Titre des Cartes', section: 'colon' },
        { key: 'colon_card1_title', value: 'Digestion Légère', label: 'Carte 1 Titre', section: 'colon' },
        { key: 'colon_card1_text', value: 'Fini les ballonnements et lourdeurs après le repas.', label: 'Carte 1 Texte', section: 'colon' },
        { key: 'colon_card2_title', value: 'Ventre Plat', label: 'Carte 2 Titre', section: 'colon' },
        { key: 'colon_card2_text', value: 'Débarrassez-vous de l\'excès de gaz et affinez votre taille.', label: 'Carte 2 Texte', section: 'colon' },
        { key: 'colon_card3_title', value: 'Regain d\'Énergie', label: 'Carte 3 Titre', section: 'colon' },
        { key: 'colon_card3_text', value: 'Éliminez la fatigue chronique causée par l\'intoxication du corps.', label: 'Carte 3 Texte', section: 'colon' },

        { key: 'colon_testimonials_title', value: 'Ce que disent nos clients', label: 'Titre Témoignages', section: 'colon' },
        { key: 'colon_test1_name', value: 'Amina D.', label: 'Témoignage 1 Nom', section: 'colon' },
        { key: 'colon_test1_text', value: 'Incroyable effet en seulement 3 jours. Je me sens tellement plus légère !', label: 'Témoignage 1 Texte', section: 'colon' },
        { key: 'colon_test2_name', value: 'Kouassi B.', label: 'Témoignage 2 Nom', section: 'colon' },
        { key: 'colon_test2_text', value: 'Mon teint a changé et ma digestion est redevenue normale. Merci beaucoup.', label: 'Témoignage 2 Texte', section: 'colon' },
        { key: 'colon_test3_name', value: 'Mariam S.', label: 'Témoignage 3 Nom', section: 'colon' },
        { key: 'colon_test3_text', value: 'Le meilleur produit naturel que j\'ai testé pour la constipation. Fini les douleurs.', label: 'Témoignage 3 Texte', section: 'colon' }
    ], { onConflict: 'key' });

    if (error) return NextResponse.json({ error: error.message });
    return NextResponse.json({ success: true });
}
