export type ProductType = "product" | "kit";

export interface Product {
    id: number;
    type: ProductType;
    name: string;
    category: string;
    price: number;
    oldPrice: number | null;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    ingredients: string[];
    symptoms: string[];
    naturalPercent: number;
}

const IMGS = [
    "https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1540845511934-7721dd7adec3?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&h=600&fit=crop",
];
const img = (i: number) => IMGS[i % IMGS.length];

/* ── BEST PRODUCTS ──────────────────────────────────────────── */
export const bestProducts: Product[] = [
    {
        id: 1, type: "product",
        name: "Complexe Adaptogène", category: "Stress",
        price: 45000, oldPrice: 55000, rating: 4.9, reviews: 128,
        image: img(0), naturalPercent: 98,
        description: "Formule anti-stress à base d'ashwagandha et de rhodiole africaine.",
        ingredients: ["Ashwagandha", "Rhodiole", "Basilic sacré", "Magnésium"],
        symptoms: ["Stress chronique", "Fatigue mentale", "Irritabilité", "Manque de concentration"],
    },
    {
        id: 2, type: "product",
        name: "Immuno Shield+", category: "Immunité",
        price: 39000, oldPrice: null, rating: 4.8, reviews: 94,
        image: img(1), naturalPercent: 100,
        description: "Renforce les défenses naturelles grâce aux plantes immunostimulantes d'Afrique.",
        ingredients: ["Moringa", "Gingembre", "Curcuma", "Baobab"],
        symptoms: ["Infections récurrentes", "Faiblesse immunitaire", "Rhumes fréquents"],
    },
    {
        id: 3, type: "product",
        name: "Nuit Sereine", category: "Sommeil",
        price: 42000, oldPrice: 52000, rating: 5.0, reviews: 156,
        image: img(2), naturalPercent: 95,
        description: "Endormissement naturel et sommeil réparateur sans accoutumance.",
        ingredients: ["Valériane", "Passiflore", "Mélatonine végétale", "Camomille"],
        symptoms: ["Insomnie", "Réveils nocturnes", "Anxiété du soir", "Fatigue au réveil"],
    },
    {
        id: 4, type: "product",
        name: "Flora Balance", category: "Digestion",
        price: 38000, oldPrice: null, rating: 4.7, reviews: 82,
        image: img(3), naturalPercent: 100,
        description: "Rééquilibre la flore intestinale avec des probiotiques naturels africains.",
        ingredients: ["Psyllium", "Aloès vera", "Fenouil", "Gingembre"],
        symptoms: ["Ballonnements", "Transit irrégulier", "Inconforts digestifs"],
    },
    {
        id: 5, type: "product",
        name: "Cognitive Pro", category: "Focus",
        price: 52000, oldPrice: 65000, rating: 4.9, reviews: 201,
        image: img(4), naturalPercent: 92,
        description: "Booste la mémoire et la concentration avec des nootropiques naturels.",
        ingredients: ["Bacopa", "Ginkgo biloba", "Lion's Mane", "Zinc"],
        symptoms: ["Manque de focus", "Mémoire faible", "Brouillard mental", "Fatigue cognitive"],
    },
    {
        id: 6, type: "product",
        name: "Détox Cellulaire", category: "Détox",
        price: 48000, oldPrice: null, rating: 4.8, reviews: 67,
        image: img(5), naturalPercent: 100,
        description: "Élimine les toxines accumulées et purifie l'organisme en profondeur.",
        ingredients: ["Chardon-marie", "Curcuma", "Artichaut", "Spiruline"],
        symptoms: ["Toxines accumulées", "Teint terne", "Manque d'énergie", "Lourdeurs"],
    },
];

/* ── ALL PRODUCTS ───────────────────────────────────────────── */
export const allProducts: Product[] = [
    {
        id: 7, type: "product",
        name: "Racine de Moringa", category: "Immunité",
        price: 29000, oldPrice: null, rating: 4.6, reviews: 55,
        image: img(1), naturalPercent: 100,
        description: "La plante miracle africaine riche en vitamines et minéraux essentiels.",
        ingredients: ["Moringa oleifera", "Vitamine C naturelle", "Fer", "Calcium"],
        symptoms: ["Carences nutritionnelles", "Faiblesse générale", "Immunité basse"],
    },
    {
        id: 8, type: "product",
        name: "Gingembre Forte", category: "Digestion",
        price: 25000, oldPrice: 32000, rating: 4.5, reviews: 43,
        image: img(3), naturalPercent: 100,
        description: "Extrait concentré de gingembre africain pour une digestion optimale.",
        ingredients: ["Gingembre", "Poivre noir", "Citron", "Miel"],
        symptoms: ["Nausées", "Indigestion", "Douleurs abdominales"],
    },
    {
        id: 9, type: "product",
        name: "Baobab Vital", category: "Énergie",
        price: 34000, oldPrice: null, rating: 4.7, reviews: 89,
        image: img(0), naturalPercent: 98,
        description: "La pulpe de baobab pour une énergie durable et un bien-être quotidien.",
        ingredients: ["Baobab", "Datte", "Spiruline", "Fer"],
        symptoms: ["Fatigue chronique", "Manque de vitalité", "Faiblesse physique"],
    },
    {
        id: 10, type: "product",
        name: "Kinkéliba Zen", category: "Stress",
        price: 31000, oldPrice: 38000, rating: 4.8, reviews: 71,
        image: img(4), naturalPercent: 100,
        description: "La plante apaisante du Sénégal pour calmer le stress et l'anxiété.",
        ingredients: ["Kinkéliba", "Citronnelle", "Mélisse", "Magnésium"],
        symptoms: ["Stress", "Anxiété légère", "Tensions musculaires"],
    },
    {
        id: 11, type: "product",
        name: "Bissap Pur", category: "Détox",
        price: 22000, oldPrice: null, rating: 4.4, reviews: 36,
        image: img(5), naturalPercent: 100,
        description: "Hibiscus africain riche en antioxydants pour purifier et revitaliser.",
        ingredients: ["Hibiscus", "Citron", "Gingembre", "Vitamine C"],
        symptoms: ["Toxines", "Mauvaise circulation", "Radicaux libres"],
    },
    {
        id: 12, type: "product",
        name: "Ashwagandha Bio", category: "Focus",
        price: 44000, oldPrice: 50000, rating: 4.9, reviews: 112,
        image: img(2), naturalPercent: 95,
        description: "L'adaptogène roi pour le focus, la mémoire et la résistance au stress.",
        ingredients: ["Ashwagandha", "Poivre noir", "Vitamine B6", "Zinc"],
        symptoms: ["Fatigue mentale", "Manque de concentration", "Stress", "Anxiété"],
    },
];

/* ── KITS ───────────────────────────────────────────────────── */
export const kits: Product[] = [
    {
        id: 13, type: "kit",
        name: "Kit Bien-être Total", category: "Kit",
        price: 99000, oldPrice: 130000, rating: 4.9, reviews: 88,
        image: img(0), naturalPercent: 98,
        description: "Un programme complet pour retrouver vitalité, sérénité et équilibre au quotidien.",
        ingredients: ["Complexe Adaptogène", "Immuno Shield+", "Détox Cellulaire"],
        symptoms: ["Stress & épuisement", "Immunité fragilisée", "Toxines accumulées", "Manque de vitalité"],
    },
    {
        id: 14, type: "kit",
        name: "Kit Immunité Famille", category: "Kit",
        price: 85000, oldPrice: 110000, rating: 4.8, reviews: 64,
        image: img(1), naturalPercent: 100,
        description: "Protégez toute la famille avec nos boucliers naturels anti-infections.",
        ingredients: ["Immuno Shield+", "Racine de Moringa", "Gingembre Forte"],
        symptoms: ["Rhumes fréquents", "Infections récurrentes", "Faiblesse immunitaire", "Fatigue saisonnière"],
    },
    {
        id: 15, type: "kit",
        name: "Kit Détox 30 jours", category: "Kit",
        price: 79000, oldPrice: null, rating: 4.7, reviews: 52,
        image: img(5), naturalPercent: 100,
        description: "Cure complète de 30 jours pour purifier le corps et retrouver de l'éclat.",
        ingredients: ["Détox Cellulaire", "Bissap Pur", "Flora Balance"],
        symptoms: ["Toxines accumulées", "Teint terne", "Ballonnements", "Fatigue chronique"],
    },
    {
        id: 16, type: "kit",
        name: "Kit Sommeil Profond", category: "Kit",
        price: 72000, oldPrice: 90000, rating: 5.0, reviews: 140,
        image: img(2), naturalPercent: 95,
        description: "Retrouvez un sommeil profond et réparateur dès la première semaine.",
        ingredients: ["Nuit Sereine", "Kinkéliba Zen", "Magnésium marin"],
        symptoms: ["Insomnie", "Réveils nocturnes", "Anxiété du soir", "Fatigue au réveil"],
    },
    {
        id: 17, type: "kit",
        name: "Kit Focus Étudiant", category: "Kit",
        price: 68000, oldPrice: null, rating: 4.6, reviews: 47,
        image: img(4), naturalPercent: 92,
        description: "Optimisez concentration, mémoire et performance intellectuelle pour les examens.",
        ingredients: ["Cognitive Pro", "Ashwagandha Bio", "Baobab Vital"],
        symptoms: ["Manque de focus", "Fatigue mentale", "Stress d'examen", "Mémoire faible"],
    },
    {
        id: 18, type: "kit",
        name: "Kit Énergie Active", category: "Kit",
        price: 91000, oldPrice: 115000, rating: 4.8, reviews: 76,
        image: img(3), naturalPercent: 97,
        description: "Carburant naturel pour les actifs qui veulent performer sans stimulants chimiques.",
        ingredients: ["Baobab Vital", "Cognitive Pro", "Gingembre Forte"],
        symptoms: ["Fatigue physique", "Manque d'énergie", "Récupération lente", "Baisse de motivation"],
    },
];

/* ── HELPERS ────────────────────────────────────────────────── */
export const allData: Product[] = [...bestProducts, ...allProducts, ...kits];

export function getProductById(id: number): Product | undefined {
    return allData.find((p) => p.id === id);
}

export function getSimilarProducts(product: Product, count = 2): Product[] {
    return allData
        .filter((p) => p.id !== product.id && p.category === product.category)
        .slice(0, count)
        // If not enough in same category, fill with random others
        .concat(
            allData
                .filter(
                    (p) =>
                        p.id !== product.id &&
                        p.category !== product.category
                )
                .slice(0, Math.max(0, count - allData.filter((p) => p.id !== product.id && p.category === product.category).length))
        )
        .slice(0, count);
}
