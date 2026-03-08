import { getSiteConfig } from "@/lib/site-config";
import ColonPropreClient from "./colon-propre-client";

export const dynamic = "force-dynamic";

export default async function ColonProprePage() {
    const config = await getSiteConfig();
    return <ColonPropreClient config={config} />;
}
