import { supabaseAdmin } from "@/lib/supabase-admin";
import { bestProducts, allProducts, kits, type Product } from "@/lib/products-data";

// DB row shape (snake_case from Supabase)
interface DBProduct {
    id: string;
    type: string;
    name: string;
    category: string;
    price: number;
    old_price: number | null;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    ingredients: string[];
    symptoms: string[];
    natural_percent: number;
}

// Convert DB row to the Product shape used by components
function toProduct(row: DBProduct): Product {
    return {
        id: Number(row.id),
        type: row.type as "product" | "kit",
        name: row.name,
        category: row.category,
        price: row.price,
        oldPrice: row.old_price ?? null,
        rating: row.rating,
        reviews: row.reviews,
        // Image: use DB URL if non-empty, otherwise keep whatever was stored (may be a /produits/ path)
        image: row.image && row.image.trim() !== "" ? row.image : "",
        description: row.description,
        ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
        symptoms: Array.isArray(row.symptoms) ? row.symptoms : [],
        naturalPercent: row.natural_percent ?? 100,
    };
}

export interface ProductsData {
    best: Product[];
    all: Product[];
    kits: Product[];
}

/**
 * Fetch all products from Supabase.
 * Falls back to the static data file if DB is unavailable.
 */
export async function getProducts(): Promise<ProductsData> {
    try {
        const { data, error } = await supabaseAdmin
            .from("itna_products")
            .select("*")
            .order("id");

        if (error || !data || data.length === 0) {
            console.warn("[getProducts] Using static fallback:", error?.message);
            return { best: bestProducts, all: allProducts, kits };
        }

        const dbProducts = data as DBProduct[];
        const allItems = dbProducts.map(toProduct);

        // Separate by type
        const productItems = allItems.filter(p => p.type === "product");
        const kitItems = allItems.filter(p => p.type === "kit");

        return {
            best: productItems.slice(0, 6),   // first 6 products shown in carousel
            all: productItems,
            kits: kitItems,
        };
    } catch (e) {
        console.error("[getProducts] Error:", e);
        return { best: bestProducts, all: allProducts, kits };
    }
}
