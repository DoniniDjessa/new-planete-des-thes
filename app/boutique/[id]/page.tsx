"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Star,
    ArrowLeft,
    ShoppingCart,
    CheckCircle2,
    Minus,
    Plus,
    Share2,
    Heart,
    Leaf,
    Package,
    ShoppingBag,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ShopHeader } from "@/components/shop-header";
import { getProductById, getSimilarProducts, type Product } from "@/lib/products-data";
import { imgSrc } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";

/* ─────────── Fetch product from DB (client-side) ─────────── */
async function fetchProductFromDB(id: string | number): Promise<Product | null> {
    try {
        const res = await fetch(`/api/admin/products?id=${id}`);
        if (!res.ok) return null;
        const data = await res.json();
        // API returns array or single object
        const row = Array.isArray(data) ? data.find((p: any) => String(p.id) === String(id)) : data;
        if (!row) return null;
        return {
            id: Number(row.id),
            type: row.type as "product" | "kit",
            name: row.name,
            category: row.category,
            price: row.price,
            oldPrice: row.old_price ?? null,
            rating: row.rating,
            reviews: row.reviews,
            image: row.image || "",
            description: row.description,
            ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
            symptoms: Array.isArray(row.symptoms) ? row.symptoms : [],
            naturalPercent: row.natural_percent ?? 100,
        };
    } catch {
        return null;
    }
}

/* ─────────── Mini card ─────────── */
function MiniProductCard({ product }: { product: Product }) {
    const src = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);
    return (
        <Link href={`/boutique/${product.id}`} className="group block">
            <div className="overflow-hidden rounded-2xl bg-card shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                    <img
                        src={src}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/300x225?text=ITNA"; }}
                    />
                    <Badge className="absolute left-2 top-2 text-[10px] border-0 bg-primary/80 text-primary-foreground px-2 py-0.5">
                        {product.category}
                    </Badge>
                    <Button
                        size="icon"
                        className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-primary text-primary-foreground opacity-100 lg:opacity-0 lg:group-hover:opacity-100 shadow-lg transition-all duration-300 hover:scale-110"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const src = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);
                            useCartStore.getState().addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: src,
                                quantity: 1,
                            });
                            toast.success("Produit ajouté au panier !");
                        }}
                    >
                        <ShoppingCart className="h-3 w-3" />
                    </Button>
                </div>
                <div className="p-3">
                    <h4 className="font-serif text-sm font-bold text-foreground line-clamp-2 leading-tight">
                        {product.name}
                    </h4>
                    <div className="mt-1 flex items-center gap-1">
                        <Star className="h-3 w-3 fill-accent text-accent" />
                        <span className="text-[11px] text-foreground/55">{product.rating}</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-primary">
                        {product.price.toLocaleString("fr-FR")} Fcfa
                    </p>
                </div>
            </div>
        </Link>
    );
}

function Divider() {
    return <div className="my-6 h-px bg-border/60" />;
}

/* ─────────── Shared info block ─────────── */
function ProductInfo({
    product,
    qty, setQty, liked, setLiked, isDesktop = false, onAddToCart
}: {
    product: Product; qty: number; setQty: (n: number) => void;
    liked: boolean; setLiked: (v: boolean) => void; isDesktop?: boolean;
    onAddToCart: () => void;
}) {
    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : null;

    return (
        <div className="flex flex-col h-full">
            {isDesktop && (
                <div className="mb-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                        <Badge className="border-0 bg-secondary text-primary text-xs px-3 py-1">
                            {product.category}
                        </Badge>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setLiked(!liked)}
                                className={`flex h-9 w-9 items-center justify-center rounded-full transition border ${liked
                                    ? "bg-red-50 border-red-200 text-red-500"
                                    : "border-border text-foreground/40 hover:text-red-500"
                                    }`}
                            >
                                <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                            </button>
                            <button className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/40 hover:text-primary transition">
                                <Share2 className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                    <h1 className="font-serif text-3xl lg:text-4xl font-extrabold text-foreground leading-tight">
                        {product.name}
                    </h1>
                    {discount && (
                        <span className="inline-block mt-2 rounded-full bg-[#FF8C00] text-white text-xs font-bold px-3 py-1">
                            -{discount}% de réduction
                        </span>
                    )}
                </div>
            )}

            {/* Rating + natural */}
            <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "fill-muted text-muted"}`}
                            />
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                    <span className="text-sm text-foreground/50">({product.reviews} avis)</span>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1">
                    <Leaf className="h-3 w-3 text-primary" />
                    <span className="text-xs font-semibold text-primary">{product.naturalPercent}% naturel</span>
                </div>
            </div>

            <Divider />

            {/* Description */}
            <div>
                <p className="text-xs font-bold uppercase tracking-wider text-foreground/35 mb-2">Description</p>
                <p className="text-sm text-foreground/70 leading-relaxed">{product.description}</p>
            </div>

            <Divider />

            {/* Symptoms */}
            {product.symptoms.length > 0 && (
                <>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-foreground/35 mb-3">
                            {product.type === "kit" ? "Indiqué pour" : "Soulage"}
                        </p>
                        <ul className="space-y-2.5">
                            {product.symptoms.map((s) => (
                                <li key={s} className="flex items-center gap-2.5">
                                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span className="text-sm text-foreground/75">{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <Divider />
                </>
            )}

            {/* Ingredients */}
            {product.ingredients.length > 0 && (
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground/35 mb-3">
                        {product.type === "kit" ? "Produits inclus" : "Ingrédients actifs"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {product.ingredients.map((ing) => (
                            <span
                                key={ing}
                                className="flex items-center gap-1.5 rounded-full bg-secondary/70 px-3 py-1.5 text-xs font-medium text-primary"
                            >
                                {product.type === "kit" ? (
                                    <Package className="h-3 w-3 flex-shrink-0" />
                                ) : (
                                    <Leaf className="h-3 w-3 flex-shrink-0" />
                                )}
                                {ing}
                            </span>
                        ))}
                    </div>
                    <Divider />
                </div>
            )}

            {/* Quantity */}
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground/60">Quantité</span>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary transition hover:bg-secondary/80"
                    >
                        <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-base font-bold text-foreground w-5 text-center">{qty}</span>
                    <button
                        onClick={() => setQty(qty + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:bg-primary/90"
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* Universal price + CTA */}
            <div className="mt-8">
                {isDesktop && (
                    <div className="flex items-end gap-3 mb-4">
                        <span className="text-3xl font-extrabold text-primary">
                            {(product.price * qty).toLocaleString("fr-FR")} Fcfa
                        </span>
                        {product.oldPrice && (
                            <span className="text-base text-foreground/40 line-through pb-1">
                                {(product.oldPrice * qty).toLocaleString("fr-FR")} Fcfa
                            </span>
                        )}
                    </div>
                )}
                <Button
                    onClick={onAddToCart}
                    className="w-full rounded-full bg-primary text-primary-foreground h-13 text-base font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 flex items-center justify-center gap-2"
                >
                    <ShoppingCart className="h-5 w-5" />
                    Ajouter au panier
                </Button>
            </div>
        </div>
    );
}

/* ─────────── Main page ─────────── */
export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [qty, setQty] = useState(1);
    const [liked, setLiked] = useState(false);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    const addItem = useCartStore((state) => state.addItem);
    const items = useCartStore((state) => state.items);
    const [cartCount, setCartCount] = useState(0);

    const rawId = String(params.id);

    useEffect(() => {
        setCartCount(items.reduce((total, item) => total + item.quantity, 0));
    }, [items]);

    const handleAddToCart = () => {
        if (!product) return;
        const resolvedImage = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: resolvedImage,
            quantity: qty
        });
        toast.success("Produit ajouté au panier !", {
            description: `${qty} x ${product.name}`,
            action: {
                label: "Voir le panier",
                onClick: () => router.push("/cart"),
            },
        });
        // Cart count will automatically update via useEffect listening to items
    };

    useEffect(() => {
        async function load() {
            setLoading(true);
            // 1. Try the DB first
            const dbProduct = await fetchProductFromDB(rawId);
            if (dbProduct) {
                setProduct(dbProduct);
            } else {
                // 2. Fall back to static data
                const staticProduct = getProductById(Number(rawId));
                setProduct(staticProduct ?? null);
            }
            setLoading(false);
        }
        load();
    }, [rawId]);

    if (loading) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-primary opacity-40" />
                <p className="text-sm text-muted-foreground">Chargement du produit…</p>
            </main>
        );
    }

    if (!product) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
                <p className="text-lg font-semibold text-foreground">Produit introuvable</p>
                <Link href="/boutique">
                    <Button variant="outline" className="rounded-full">← Retour à la boutique</Button>
                </Link>
            </main>
        );
    }

    const similar = getSimilarProducts(product, 2);
    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : null;

    const resolvedImage = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);

    return (
        <main className="min-h-screen bg-background">

            {/* DESKTOP */}
            <div className="hidden lg:block">
                <ShopHeader />
                <div className="h-20" />

                <div className="mx-auto max-w-6xl px-8 pt-6">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-sm text-foreground/55 hover:text-primary transition"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                    </button>
                </div>

                <div className="mx-auto max-w-6xl px-8 py-8 grid grid-cols-2 gap-12 items-start">
                    <div className="sticky top-28">
                        <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/40 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                            <img src={resolvedImage} alt={product.name} className="h-full w-full object-cover"
                                onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/600x600?text=ITNA"; }} />
                            {discount && (
                                <span className="absolute top-5 right-5 rounded-full bg-[#FF8C00] text-white text-sm font-bold px-4 py-2 shadow-lg">
                                    -{discount}%
                                </span>
                            )}
                            <Badge className="absolute top-5 left-5 border-0 bg-black/30 backdrop-blur-sm text-white text-sm px-3 py-1">
                                {product.category}
                            </Badge>
                        </div>
                    </div>

                    <div className="py-2">
                        <ProductInfo product={product} qty={qty} setQty={setQty} liked={liked} setLiked={setLiked} isDesktop={true} onAddToCart={handleAddToCart} />
                    </div>
                </div>

                {similar.length > 0 && (
                    <div className="mx-auto max-w-6xl px-8 pb-16">
                        <div className="h-px bg-border/60 mb-10" />
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-serif text-2xl font-bold text-foreground">Vous aimerez aussi</h3>
                            <Link href="/boutique">
                                <Button variant="outline" size="sm" className="rounded-full border-primary/20 text-primary hover:bg-secondary bg-transparent">
                                    Voir tout
                                </Button>
                            </Link>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {similar.map((p) => <MiniProductCard key={p.id} product={p} />)}
                        </div>
                    </div>
                )}
            </div>

            {/* MOBILE */}
            <div className="lg:hidden pb-36">
                <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/40">
                    <div className="flex h-14 items-center px-4 gap-3">
                        <button
                            onClick={() => router.back()}
                            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/80 transition"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </button>
                        <Link href="/" className="flex flex-1 items-center justify-center gap-1.5 min-w-0">
                            <img src="/the.png" alt="Planète des Thés" className="h-6 w-6 flex-shrink-0 object-contain" />
                            <span className="font-serif text-sm font-semibold text-primary truncate">Planète des Thés</span>
                        </Link>
                        <Link href="/cart" className="flex-shrink-0">
                            <div className="flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3 py-1.5 shadow-md">
                                <ShoppingBag className="h-4 w-4" />
                                <span className="text-xs font-semibold">Panier</span>
                                {cartCount > 0 && (
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FF8C00] text-[9px] font-bold leading-none">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                        </Link>
                    </div>
                </header>

                <div className="h-14" />

                <div className="relative w-full aspect-[4/5] max-h-[65vh] overflow-hidden bg-secondary/40">
                    <img src={resolvedImage} alt={product.name} className="h-full w-full object-cover"
                        onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/400x500?text=ITNA"; }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <div className="absolute top-4 right-4 flex items-center gap-2">
                        <button
                            onClick={() => setLiked(!liked)}
                            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition ${liked ? "bg-red-500 text-white" : "bg-black/30 text-white hover:bg-black/50"}`}
                        >
                            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                        </button>
                        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition">
                            <Share2 className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 px-5 pb-10">
                        <div className="flex items-end justify-between gap-3">
                            <div className="flex-1 min-w-0">
                                <Badge className="border-0 bg-white/20 backdrop-blur-sm text-white text-xs mb-2">
                                    {product.category}
                                </Badge>
                                <h1 className="font-serif text-2xl font-extrabold text-white leading-tight drop-shadow-md">
                                    {product.name}
                                </h1>
                            </div>
                            {discount && (
                                <span className="flex-shrink-0 rounded-full bg-[#FF8C00] text-white text-xs font-bold px-3 py-1.5 shadow-lg">
                                    -{discount}%
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="relative z-10 -mt-8 rounded-t-[2rem] bg-background shadow-[0_-8px_30px_rgba(0,0,0,0.12)] px-5 pt-7">
                    <ProductInfo product={product} qty={qty} setQty={setQty} liked={liked} setLiked={setLiked} isDesktop={false} onAddToCart={handleAddToCart} />

                    {similar.length > 0 && (
                        <div className="mt-2 mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-serif text-lg font-bold text-foreground">Vous aimerez aussi</h3>
                                <Link href="/boutique">
                                    <Button variant="ghost" size="sm" className="text-xs text-foreground/50 h-7 px-2">Voir tout</Button>
                                </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {similar.map((p) => <MiniProductCard key={p.id} product={p} />)}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sticky CTA */}
                <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/50 px-4 py-3 flex items-center gap-3">
                    <div className="min-w-0">
                        <p className="text-[10px] text-foreground/45 leading-none">Total</p>
                        <p className="text-lg font-extrabold text-primary leading-tight">
                            {(product.price * qty).toLocaleString("fr-FR")} Fcfa
                        </p>
                        {product.oldPrice && (
                            <p className="text-[10px] text-foreground/35 line-through">
                                {(product.oldPrice * qty).toLocaleString("fr-FR")}
                            </p>
                        )}
                    </div>
                    <Button
                        onClick={handleAddToCart}
                        className="flex-1 rounded-full bg-primary text-primary-foreground h-12 text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 flex items-center justify-center gap-2"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Ajouter au panier
                    </Button>
                </div>
            </div>
        </main>
    );
}
