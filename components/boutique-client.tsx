"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal, Star, Heart, X, ChevronDown, Package, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { toast } from "sonner";
import { allData, type Product } from "@/lib/products-data";
import { useCartStore } from "@/lib/cart-store";

const CATEGORIES = ["Tous", "Digestion", "Détox", "Immunité", "Stress", "Sommeil", "Énergie", "Focus"];
const TYPES = ["Tous", "Produits", "Kits"];
const SORTS = [
    { label: "Popularité", value: "rating" },
    { label: "Prix croissant", value: "price_asc" },
    { label: "Prix décroissant", value: "price_desc" },
    { label: "Meilleures notes", value: "reviews" },
];
const MAX_PRICE = 150000;

function ProductCard({ product }: { product: Product }) {
    const [fav, setFav] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
        });
        toast.success("Produit ajouté au panier !");
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
        >
            <Link href={`/boutique/${product.id}`} className="group block h-full">
                <div className={`relative h-full flex flex-col overflow-hidden rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 ${product.type === "kit" ? "bg-[#FFF8F0] border border-[#FF8C00]/15" : "bg-card"}`}>
                    {/* Fav */}
                    <button
                        onClick={(e) => { e.preventDefault(); setFav(p => !p); }}
                        className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all ${fav ? "bg-red-500 text-white" : "bg-white/80 backdrop-blur text-foreground/40 hover:text-red-500"}`}
                    >
                        <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
                    </button>

                    {/* Badges */}
                    <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
                        <span className="inline-flex items-center rounded-full bg-primary/80 backdrop-blur px-2 py-0.5 text-[10px] font-semibold text-white">
                            {product.category}
                        </span>
                        {product.type === "kit" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FF8C00] px-2 py-0.5 text-[10px] font-semibold text-white">
                                <Package className="h-2.5 w-2.5" /> Kit
                            </span>
                        )}
                        {product.oldPrice && (
                            <span className="inline-flex rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                                -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                            </span>
                        )}
                    </div>

                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden bg-secondary/40">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col flex-1 p-3">
                        <h3 className="font-serif text-sm font-bold text-foreground line-clamp-2 leading-tight">
                            {product.name}
                        </h3>
                        <p className="mt-1 text-[11px] text-foreground/50 line-clamp-2">{product.description}</p>

                        {/* Stars */}
                        <div className="mt-1.5 flex items-center gap-1">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-[#FF8C00] text-[#FF8C00]" : "fill-muted text-muted"}`} />
                                ))}
                            </div>
                            <span className="text-[10px] text-foreground/50">({product.reviews})</span>
                        </div>

                        {/* Price & Cart Button */}
                        <div className="mt-auto pt-2 flex items-center justify-between gap-1.5">
                            <div>
                                <span className="text-sm font-bold text-primary block">{product.price.toLocaleString("fr-FR")} Fcfa</span>
                                {product.oldPrice && (
                                    <span className="text-xs text-foreground/40 line-through">{product.oldPrice.toLocaleString("fr-FR")}</span>
                                )}
                            </div>
                            <Button
                                size="icon"
                                className={`h-8 w-8 flex-shrink-0 rounded-full shadow-sm hover:scale-105 ${product.type === "kit" ? "bg-[#FF8C00]" : "bg-primary"} text-white`}
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Natural percent badge */}
                        <div className="mt-1.5">
                            <div className="flex justify-between text-[10px] text-foreground/50 mb-0.5">
                                <span>Naturel</span><span>{product.naturalPercent}%</span>
                            </div>
                            <div className="h-1 w-full rounded-full bg-secondary overflow-hidden">
                                <div className="h-full rounded-full bg-primary" style={{ width: `${product.naturalPercent}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

export function BoutiqueClient() {
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [category, setCategory] = useState("Tous");
    const [type, setType] = useState("Tous");
    const [sort, setSort] = useState("rating");
    const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
    const [showFilters, setShowFilters] = useState(false);
    const [showSortMenu, setShowSortMenu] = useState(false);

    // Debounce search
    useEffect(() => {
        const t = setTimeout(() => setDebouncedQuery(query), 300);
        return () => clearTimeout(t);
    }, [query]);

    const activeFilterCount = useMemo(() => {
        let n = 0;
        if (category !== "Tous") n++;
        if (type !== "Tous") n++;
        if (maxPrice < MAX_PRICE) n++;
        return n;
    }, [category, type, maxPrice]);

    const filtered = useMemo(() => {
        let list = [...allData];

        // Search
        if (debouncedQuery) {
            const q = debouncedQuery.toLowerCase();
            list = list.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.symptoms.some(s => s.toLowerCase().includes(q))
            );
        }

        // Category
        if (category !== "Tous") {
            list = list.filter(p => p.category === category);
        }

        // Type
        if (type === "Produits") list = list.filter(p => p.type === "product");
        if (type === "Kits") list = list.filter(p => p.type === "kit");

        // Price
        list = list.filter(p => p.price <= maxPrice);

        // Sort
        if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
        else if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
        else if (sort === "reviews") list.sort((a, b) => b.reviews - a.reviews);
        else list.sort((a, b) => b.rating - a.rating);

        return list;
    }, [debouncedQuery, category, type, maxPrice, sort]);

    const resetFilters = () => {
        setCategory("Tous");
        setType("Tous");
        setMaxPrice(MAX_PRICE);
        setQuery("");
    };

    const FilterPanel = () => (
        <div className="space-y-6">
            {/* Type */}
            <div>
                <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide mb-2">Type</p>
                <div className="flex flex-wrap gap-2">
                    {TYPES.map(t => (
                        <button
                            key={t}
                            onClick={() => setType(t)}
                            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${type === t ? "bg-primary text-white shadow" : "bg-secondary text-foreground/70 hover:bg-secondary/80"}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Category */}
            <div>
                <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide mb-2">Catégorie</p>
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map(c => (
                        <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${category === c ? "bg-[#FF8C00] text-white shadow" : "bg-secondary text-foreground/70 hover:bg-secondary/80"}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div>
                <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide mb-2">
                    Prix max : <span className="text-primary font-bold">{maxPrice.toLocaleString("fr-FR")} Fcfa</span>
                </p>
                <input
                    type="range"
                    min={10000}
                    max={MAX_PRICE}
                    step={5000}
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-primary h-2 rounded-full"
                />
                <div className="flex justify-between text-[10px] text-foreground/40 mt-1">
                    <span>10 000 Fcfa</span><span>150 000 Fcfa</span>
                </div>
            </div>

            {activeFilterCount > 0 && (
                <button onClick={resetFilters} className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium">
                    <X className="h-4 w-4" /> Réinitialiser les filtres
                </button>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-primary text-white py-14 px-4">
                <div className="mx-auto max-w-7xl">
                    <h1 className="font-serif text-3xl sm:text-4xl font-extrabold mb-2">Notre Boutique</h1>
                    <p className="text-white/70 text-sm sm:text-base">
                        {allData.length} produits naturels africains sélectionnés avec soin
                    </p>

                    {/* Search */}
                    <div className="mt-6 relative max-w-xl">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40 pointer-events-none" />
                        <input
                            type="text"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Rechercher un produit, symptôme..."
                            className="w-full rounded-2xl bg-white pl-12 pr-4 py-4 text-foreground placeholder:text-foreground/40 outline-none shadow-lg text-sm font-medium"
                        />
                        {query && (
                            <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground">
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Mobile toolbar */}
                <div className="flex gap-2 lg:hidden mb-6">
                    <button
                        onClick={() => setShowFilters(true)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary/20 py-2.5 text-sm font-medium text-primary bg-white shadow-sm"
                    >
                        <SlidersHorizontal className="h-4 w-4" />
                        Filtres
                        {activeFilterCount > 0 && (
                            <Badge className="bg-[#FF8C00] text-white text-[10px] px-1.5 py-0.5 rounded-full border-0 min-w-[18px] h-[18px] flex items-center justify-center">
                                {activeFilterCount}
                            </Badge>
                        )}
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowSortMenu(p => !p)}
                            className="flex items-center gap-2 rounded-xl border border-primary/20 px-4 py-2.5 text-sm font-medium text-primary bg-white shadow-sm"
                        >
                            <span>{SORTS.find(s => s.value === sort)?.label}</span>
                            <ChevronDown className="h-4 w-4" />
                        </button>
                        <AnimatePresence>
                            {showSortMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="absolute right-0 top-full mt-2 z-50 w-48 rounded-2xl bg-card shadow-xl border border-border overflow-hidden"
                                >
                                    {SORTS.map(s => (
                                        <button
                                            key={s.value}
                                            onClick={() => { setSort(s.value); setShowSortMenu(false); }}
                                            className={`w-full px-4 py-3 text-sm text-left transition-colors ${sort === s.value ? "bg-primary text-white font-semibold" : "hover:bg-secondary text-foreground"}`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Desktop sidebar filter */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-24 rounded-2xl bg-card border border-border p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-serif font-bold text-foreground text-lg">Filtres</h2>
                                {activeFilterCount > 0 && (
                                    <button onClick={resetFilters} className="text-xs text-red-500 hover:underline">Réinitialiser</button>
                                )}
                            </div>
                            <FilterPanel />
                        </div>
                    </aside>

                    {/* Main grid */}
                    <div className="flex-1">
                        {/* Desktop sort + results count */}
                        <div className="hidden lg:flex items-center justify-between mb-6">
                            <p className="text-sm text-foreground/60">
                                <span className="font-semibold text-foreground">{filtered.length}</span> résultat{filtered.length !== 1 ? "s" : ""}
                                {debouncedQuery && <> pour "<span className="text-primary">{debouncedQuery}</span>"</>}
                            </p>
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-foreground/60">Trier par :</span>
                                <div className="flex gap-2">
                                    {SORTS.map(s => (
                                        <button
                                            key={s.value}
                                            onClick={() => setSort(s.value)}
                                            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${sort === s.value ? "bg-primary text-white" : "bg-secondary text-foreground/70 hover:bg-secondary/80"}`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Category chips – desktop */}
                        <div className="hidden lg:flex flex-wrap gap-2 mb-6">
                            {CATEGORIES.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setCategory(c)}
                                    className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${category === c ? "bg-[#FF8C00] text-white shadow" : "bg-secondary text-foreground/70 hover:bg-secondary/80"}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            {filtered.length === 0 ? (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col items-center justify-center py-20 text-center"
                                >
                                    <div className="text-5xl mb-4">🌿</div>
                                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">Aucun produit trouvé</h3>
                                    <p className="text-foreground/60 text-sm mb-6">Essayez de modifier vos filtres ou votre recherche.</p>
                                    <button onClick={resetFilters} className="rounded-full bg-primary text-white px-6 py-2.5 text-sm font-medium">
                                        Réinitialiser
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="grid"
                                    layout
                                    className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-5"
                                >
                                    <AnimatePresence>
                                        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Mobile Filter Drawer */}
            <AnimatePresence>
                {showFilters && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowFilters(false)}
                            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                        />
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-card p-6 shadow-2xl lg:hidden max-h-[85vh] overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-serif font-bold text-xl">Filtres</h2>
                                <button onClick={() => setShowFilters(false)} className="h-8 w-8 flex items-center justify-center rounded-full bg-secondary text-foreground/60">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <FilterPanel />
                            <Button
                                onClick={() => setShowFilters(false)}
                                className="w-full mt-6 rounded-full bg-primary text-white py-3"
                            >
                                Voir {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
                            </Button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
