import { getSiteConfig } from "@/lib/site-config";
import { getProducts } from "@/lib/get-products";
import ColonPropreClient from "./colon-propre-client";

export const dynamic = "force-dynamic";

export default async function ColonProprePage() {
    const config = await getSiteConfig();
    const products = await getProducts();
    return <ColonPropreClient config={config} products={products} />;
}
