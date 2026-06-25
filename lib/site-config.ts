import { supabaseAdmin } from "@/lib/supabase-admin";

export type SiteConfig = Record<string, string>;

// Fallback defaults so the site never breaks even if DB is empty
const DEFAULTS: SiteConfig = {
    header_phone: "+2250708745727",
    header_facebook_url: "https://facebook.com/itnaafrique",
    header_facebook_label: "Facebook",
    hero_badge: "Achetez vos médicaments naturels africains en ligne",
    hero_title: "Boutique de Soins naturels",
    hero_subtitle: "Achetez directement vos remèdes et produits naturels africains. Livraison rapide, paiement sécurisé, qualité certifiée.",
    hero_cta: "Accéder à la boutique",
    hero_image: "",
    hero_badge_concentration: "98%",
    hero_badge_ethical: "Éthique",
    hero_badge_formula: "Brevetée",
    banner_text: "🌿 Livraison gratuite dès 50 000 Fcfa · 100% naturel · Origine Afrique 🌱",
    banner_bg: "#1B4332",
    products_title_best: "Nos meilleurs produits",
    products_subtitle_best: "Les formules les plus populaires de notre gamme",
    products_title_all: "Nos produits",
    products_subtitle_all: "Toute notre gamme de phytothérapie africaine",
    products_title_kits: "Nos kits",
    products_subtitle_kits: "Des programmes complets pour des résultats ciblés",
    products_cta_all: "Voir tous les produits",
    tracker_badge: "Protocole Personnalisé",
    tracker_title: "Votre Protocole de Bien-être",
    tracker_subtitle: "Un accompagnement sur mesure, calibré sur votre rythme biologique",
    tracker_results: "Résultats visibles dès la première semaine",
    contact_badge: "Envoyez un message à la plateforme",
    contact_title: "Besoin d'aide ou d'information ?",
    contact_subtitle: "Posez votre question ou demande, notre équipe vous répondra rapidement pour faciliter votre achat ou suivi.",
    contact_suggestion_1: "Demander un produit spécifique",
    contact_suggestion_2: "Obtenir des conseils d'utilisation",
    contact_suggestion_3: "Suivi de commande ou livraison",
    contact_send_btn: "Envoyer",
    trust_1: "Plantes africaines certifiées",
    trust_2: "Remèdes naturels",
    trust_3: "Origine Afrique",
    color_primary: "#1B4332",
    color_accent: "#B79344",
    color_secondary: "#D8F3DC",
    color_orange: "#FF8C00",
    footer_tagline: "La sagesse africaine des plantes au service de votre santé et vitalité.",
    footer_delivery: "Livraison Gratuite dès 50 Fcfa",
    footer_payment: "Paiement Sécurisé",
    footer_certified: "Plantes africaines certifiées & remèdes naturels",
    footer_phone: "+225 00 00 00 00",
    footer_email: "contact@itna.shop",
    footer_address: "Abidjan, Côte d'Ivoire",
    footer_instagram_url: "#",
    footer_facebook_url: "https://facebook.com/itnaafrique",
    footer_copyright: "© 2026 Planète des Thés. Tous droits réservés.",
    colon_title: "Libérez votre corps des toxines accumulées.",
    colon_desc: "Une solution 100% naturelle pour nettoyer votre colon en profondeur, éliminer les toxines accumulées et retrouver un ventre plat et une digestion légère en quelques jours seulement.",
    colon_price: "15000",
    colon_old_price: "20000",
    colon_symptoms: "Ballonnements, Constipation, Fatigue chronique, Prise de poids, Teint terne",
    colon_ingredients: "Sené, Romarin, Menthe poivrée, Badiange",
    colon_reviews_count: "128",
    colon_color_bg: "#FFFFFF",
    colon_color_text: "#1F2937",
    colon_blog_title1: "Pourquoi est-il crucial de nettoyer son côlon ?",
    colon_blog_text1: "Notre système digestif accumule avec le temps des toxines et des déchets. Ces résidus ralentissent le métabolisme, affectent notre humeur et baissent notre énergie globale.",
    colon_blog_image1: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80",
    colon_blog_title2: "Retrouvez votre vitalité naturelle",
    colon_blog_text2: "En éliminant ces toxines, vous relancez votre métabolisme. Vous ressentirez une légèreté instantanée, un ventre plat et une énergie décuplée au quotidien.",
    colon_blog_image2: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    colon_cards_title: "Les 3 bénéfices majeurs",
    colon_card1_title: "Digestion Légère",
    colon_card1_text: "Fini les ballonnements et lourdeurs après le repas.",
    colon_card2_title: "Ventre Plat",
    colon_card2_text: "Débarrassez-vous de l'excès de gaz et affinez votre taille.",
    colon_card3_title: "Regain d'Énergie",
    colon_card3_text: "Éliminez la fatigue chronique causée par l'intoxication du corps.",
    colon_testimonials_title: "Ce que disent nos clients",
    colon_test1_name: "Amina D.",
    colon_test1_text: "Incroyable effet en seulement 3 jours. Je me sens tellement plus légère !",
    colon_test2_name: "Kouassi B.",
    colon_test2_text: "Mon teint a changé et ma digestion est redevenue normale. Merci beaucoup.",
    colon_test3_name: "Mariam S.",
    colon_test3_text: "Le meilleur produit naturel que j'ai testé pour la constipation. Fini les douleurs.",
};

/**
 * Fetch the full site config from Supabase (server-side only).
 * Falls back to DEFAULTS for any missing key, so the site never breaks.
 */
export async function getSiteConfig(): Promise<SiteConfig> {
    try {
        const { data, error } = await supabaseAdmin
            .from("itna_site_config")
            .select("key, value");

        if (error || !data) {
            console.error("[getSiteConfig] Supabase error:", error?.message);
            return DEFAULTS;
        }

        // Merge DB values over defaults
        const config: SiteConfig = { ...DEFAULTS };
        for (const row of data) {
            if (row.key && row.value !== null && row.value !== undefined) {
                config[row.key] = row.value;
            }
        }
        return config;
    } catch (e) {
        console.error("[getSiteConfig] Unexpected error:", e);
        return DEFAULTS;
    }
}

/**
 * Helper: return db URL if non-empty, otherwise return the fallback public path.
 * Usage: imgSrc(config.hero_image, "/produits/default.webp")
 */
export function imgSrc(dbUrl: string | undefined, fallback: string): string {
    if (dbUrl && dbUrl.trim() !== "") return dbUrl;
    return fallback;
}
