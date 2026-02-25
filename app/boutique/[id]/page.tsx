"use client";

import { useState } from "react";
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
    Menu,
    ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ShopHeader } from "@/components/shop-header";
import { getProductById, getSimilarProducts, type Product } from "@/lib/products-data";

/* ─────────── cart counter (static for now) ─────────── */
const CART_COUNT = 2;

/* ─────────── Mini card ─────────── */
function MiniProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/boutique/${product.id}`} className="group block">
            <div className="overflow-hidden rounded-2xl bg-card shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute left-2 top-2 text-[10px] border-0 bg-primary/80 text-primary-foreground px-2 py-0.5">
                        {product.category}
                    </Badge>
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

/* ─────────── Divider ─────────── */
function Divider() {
    return <div className="my-6 h-px bg-border/60" />;
}

/* ─────────── Shared info block ─────────── */
function ProductInfo({
    product,
    qty,
    setQty,
    liked,
    setLiked,
    isDesktop = false,
}: {
    product: Product;
    qty: number;
    setQty: (n: number) => void;
    liked: boolean;
    setLiked: (v: boolean) => void;
    isDesktop?: boolean;
}) {
    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : null;

    return (
        <div className="flex flex-col h-full">
            {/* Desktop title row */}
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
                                className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "fill-muted text-muted"
                                    }`}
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
            </div>

            <Divider />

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

            {/* Desktop price + CTA */}
            {isDesktop && (
                <div className="mt-8">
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
                    <Button className="w-full rounded-full bg-primary text-primary-foreground h-13 text-base font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5" />
                        Ajouter au panier
                    </Button>
                </div>
            )}
        </div>
    );
}

/* ─────────── Main page ─────────── */
export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [qty, setQty] = useState(1);
    const [liked, setLiked] = useState(false);

    const id = Number(params.id);
    const product = getProductById(id);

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

    return (
        <main className="min-h-screen bg-background">

            {/* ══════════════════════════════════════════
          DESKTOP — shows full ShopHeader + 2-col
      ══════════════════════════════════════════ */}
            <div className="hidden lg:block">
                <ShopHeader />
                {/* Spacer for fixed header */}
                <div className="h-20" />

                {/* Back link */}
                <div className="mx-auto max-w-6xl px-8 pt-6">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-sm text-foreground/55 hover:text-primary transition"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                    </button>
                </div>

                {/* 2-column */}
                <div className="mx-auto max-w-6xl px-8 py-8 grid grid-cols-2 gap-12 items-start">
                    {/* LEFT sticky image */}
                    <div className="sticky top-28">
                        <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/40 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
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

                    {/* RIGHT info */}
                    <div className="py-2">
                        <ProductInfo
                            product={product}
                            qty={qty}
                            setQty={setQty}
                            liked={liked}
                            setLiked={setLiked}
                            isDesktop={true}
                        />
                    </div>
                </div>

                {/* Similar products */}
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
                            {similar.map((p) => (
                                <MiniProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ══════════════════════════════════════════
          MOBILE layout
      ══════════════════════════════════════════ */}
            <div className="lg:hidden pb-36">
                {/* ── Mobile top navbar ── */}
                <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/40">
                    <div className="flex h-14 items-center px-4 gap-3">
                        {/* Back */}
                        <button
                            onClick={() => router.back()}
                            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/80 transition"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </button>

                        {/* Logo centre */}
                        <Link href="/" className="flex flex-1 items-center justify-center gap-1.5 min-w-0">
                            <img src="/itna.svg" alt="ITNA" className="h-6 w-6 flex-shrink-0" />
                            <span className="font-serif text-sm font-semibold text-primary truncate">ITNA</span>
                        </Link>

                        {/* Cart pill — icon + "Panier" + counter */}
                        <Link href="/boutique" className="flex-shrink-0">
                            <div className="flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3 py-1.5 shadow-md">
                                <ShoppingBag className="h-4 w-4" />
                                <span className="text-xs font-semibold">Panier</span>
                                {CART_COUNT > 0 && (
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FF8C00] text-[9px] font-bold leading-none">
                                        {CART_COUNT}
                                    </span>
                                )}
                            </div>
                        </Link>
                    </div>
                </header>

                {/* Spacer */}
                <div className="h-14" />

                {/* Hero image */}
                <div className="relative w-full aspect-[4/5] max-h-[65vh] overflow-hidden bg-secondary/40">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Like / share */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                        <button
                            onClick={() => setLiked(!liked)}
                            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition ${liked ? "bg-red-500 text-white" : "bg-black/30 text-white hover:bg-black/50"
                                }`}
                        >
                            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                        </button>
                        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition">
                            <Share2 className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Name overlay */}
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

                {/* Content card overlapping image */}
                <div className="relative z-10 -mt-8 rounded-t-[2rem] bg-background shadow-[0_-8px_30px_rgba(0,0,0,0.12)] px-5 pt-7">
                    <ProductInfo
                        product={product}
                        qty={qty}
                        setQty={setQty}
                        liked={liked}
                        setLiked={setLiked}
                        isDesktop={false}
                    />

                    {/* Similar products */}
                    {similar.length > 0 && (
                        <div className="mt-2 mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-serif text-lg font-bold text-foreground">Vous aimerez aussi</h3>
                                <Link href="/boutique">
                                    <Button variant="ghost" size="sm" className="text-xs text-foreground/50 h-7 px-2">
                                        Voir tout
                                    </Button>
                                </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {similar.map((p) => (
                                    <MiniProductCard key={p.id} product={p} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Sticky bottom add-to-cart bar ── */}
                <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/50 px-4 py-3 flex items-center gap-3">
                    {/* Price */}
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

                    {/* CTA */}
                    <Button className="flex-1 rounded-full bg-primary text-primary-foreground h-12 text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 flex items-center justify-center gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        Ajouter au panier
                    </Button>
                </div>
            </div>
        </main>
    );
}
