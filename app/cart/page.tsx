"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function CartPage() {
    const router = useRouter();
    const { items, updateQuantity, removeItem, getTotalItems, getTotalPrice } = useCartStore();

    // Prevent hydration mismatch
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return <div className="min-h-screen bg-background" />;
    }

    const total = getTotalPrice();
    const totalItems = getTotalItems();

    return (
        <main className="min-h-screen flex flex-col bg-background">
            {/* Header placeholder - Normally would use layout or fetch config */}
            <div className="h-20 bg-background/95 backdrop-blur-md border-b border-border/40 flex items-center px-4 md:px-8 shrink-0 relative z-50">
                <button
                    onClick={() => router.back()}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/80 transition mr-4"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="font-serif text-xl md:text-2xl font-bold text-foreground">Votre Panier</h1>
                </div>
            </div>

            <div className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Cart Items */}
                <div className="flex-1">
                    {items.length === 0 ? (
                        <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-border/60">
                            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                                <ShoppingBag className="h-10 w-10" />
                            </div>
                            <h2 className="text-2xl font-serif font-bold text-foreground mb-3">Votre panier est vide</h2>
                            <p className="text-foreground/60 mb-8 max-w-sm mx-auto">Explorez notre boutique pour trouver des solutions naturelles adaptées à vos besoins.</p>
                            <Link href="/boutique">
                                <Button className="rounded-full h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base shadow-lg shadow-primary/20">
                                    Découvrir nos produits
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm font-semibold text-foreground/50 uppercase tracking-wider">
                                <div className="col-span-6">Produit</div>
                                <div className="col-span-3 text-center">Quantité</div>
                                <div className="col-span-3 text-right">Total</div>
                            </div>

                            {items.map((item) => (
                                <div key={item.id} className="group relative flex flex-col md:grid md:grid-cols-12 gap-4 items-start md:items-center py-5 border-b border-border/60 hover:bg-secondary/10 transition-colors rounded-2xl md:rounded-none px-4 md:px-0 bg-background md:bg-transparent shadow-sm md:shadow-none border md:border-b">
                                    <div className="flex items-center gap-4 col-span-6 w-full">
                                        <div className="relative h-24 w-24 rounded-xl overflow-hidden bg-secondary/40 shrink-0 border border-border/50">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0 pr-4 md:pr-0">
                                            <h3 className="font-serif font-bold text-base md:text-lg text-foreground line-clamp-2 leading-tight mb-1">{item.name}</h3>
                                            <p className="font-bold text-primary/80">{item.price.toLocaleString("fr-FR")} Fcfa</p>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="md:hidden absolute top-4 right-4 p-2 text-foreground/40 hover:text-red-500 bg-secondary/50 rounded-full transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between w-full md:w-auto md:justify-center col-span-3 mt-2 md:mt-0">
                                        <span className="md:hidden text-sm font-semibold text-foreground/50">Quantité</span>
                                        <div className="flex items-center gap-3 bg-secondary/50 rounded-full p-1 border border-border/50">
                                            <button
                                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                className="flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-sm text-foreground hover:text-primary transition"
                                            >
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>
                                            <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-sm text-foreground hover:text-primary transition"
                                            >
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="hidden md:flex flex-col items-end col-span-3">
                                        <p className="font-extrabold text-lg text-primary">{(item.price * item.quantity).toLocaleString("fr-FR")} Fcfa</p>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-xs text-foreground/40 hover:text-red-500 mt-2 flex items-center gap-1 transition-colors"
                                        >
                                            <Trash2 className="h-3 w-3" /> Supprimer
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Order Summary */}
                {items.length > 0 && (
                    <div className="w-full lg:w-[380px] shrink-0">
                        <div className="bg-secondary/30 rounded-3xl p-6 md:p-8 border border-border/60 sticky top-28">
                            <h3 className="font-serif text-xl font-bold text-foreground mb-6">Résumé de la commande</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between items-center text-sm text-foreground/70">
                                    <span>Sous-total ({totalItems} articles)</span>
                                    <span className="font-medium text-foreground">{total.toLocaleString("fr-FR")} Fcfa</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-foreground/70">
                                    <span>Frais de livraison</span>
                                    <span className="text-[#FF8C00] font-medium">Calculé à l'étape suivante</span>
                                </div>
                            </div>

                            <div className="h-px bg-border/60 w-full mb-6" />

                            <div className="flex justify-between items-end mb-8">
                                <span className="text-base font-bold text-foreground">Total TTC</span>
                                <span className="text-2xl font-extrabold text-primary">{total.toLocaleString("fr-FR")} Fcfa</span>
                            </div>

                            <Link href="/checkout" className="block w-full">
                                <Button className="w-full h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold shadow-xl shadow-primary/20">
                                    Passer la commande
                                </Button>
                            </Link>

                            <div className="mt-6 flex flex-col gap-3">
                                <div className="flex items-center gap-3 justify-center text-xs text-foreground/60">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0 text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    Paiement sécurisé à la livraison
                                </div>
                                <div className="flex items-center gap-3 justify-center text-xs text-foreground/60">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0 text-primary"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><line x1="12" y1="22.08" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    Livraison rapide et discrète
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
