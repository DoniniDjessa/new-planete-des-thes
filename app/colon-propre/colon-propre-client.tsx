"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Heart, Leaf, Loader2, Minus, Plus, Share2, ShieldCheck, ShoppingCart, Sparkles, Star, Truck } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCartStore } from "@/lib/cart-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { SiteConfig } from "@/lib/site-config";
import type { ProductsData } from "@/lib/get-products";
import { imgSrc } from "@/lib/utils";

const formSchema = z.object({
    customer_name: z.string().min(2, "Le nom complet est requis"),
    customer_phone: z.string().min(8, "Le numéro de téléphone est requis"),
    address: z.string().min(5, "L'adresse de livraison est requise"),
    notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

// This builds the dynamic obj inside the component now
const SIMILAR_PRODUCTS = [
    { id: 1, name: "Thé Minceur Ekin", price: 8000, image: "https://placehold.co/300x225?text=ITNA", category: "Minceur", rating: 4.8 },
    { id: 2, name: "Detox Foie", price: 12000, image: "https://placehold.co/300x225?text=ITNA", category: "Détox", rating: 4.7 },
];

export default function ColonPropreClient({ config, products }: { config: SiteConfig; products?: ProductsData }) {
    const COLON_PROPRE = {
        id: 999,
        name: config.colon_title || "Colon Propre Intégral",
        price: parseInt(config.colon_price) || 15000,
        oldPrice: parseInt(config.colon_old_price) || 20000,
        rating: 4.9,
        reviews: parseInt(config.colon_reviews_count) || 128,
        image: "/produits/colon-propre.webp", // En accord avec la demande : image du produit existante
        category: "Détox",
        symptoms: config.colon_symptoms ? config.colon_symptoms.split(",").map((s) => s.trim()) : ["Ballonnements", "Constipation", "Fatigue chronique", "Prise de poids", "Teint terne"],
        ingredients: config.colon_ingredients ? config.colon_ingredients.split(",").map((s) => s.trim()) : ["Sené", "Romarin", "Menthe poivrée", "Badiange"],
        description: config.colon_desc || "Une solution 100% naturelle pour nettoyer votre colon en profondeur, éliminer les toxines accumulées et retrouver un ventre plat et une digestion légère en quelques jours seulement."
    };

    const router = useRouter();
    const addItem = useCartStore(state => state.addItem);
    const [qty, setQty] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [isOrdered, setIsOrdered] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { customer_name: "", customer_phone: "", address: "", notes: "" },
    });

    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    if (!mounted) return <div className="min-h-screen bg-background text-transparent">Loading...</div>;

    const handleAddToCart = () => {
        addItem({
            id: COLON_PROPRE.id,
            name: COLON_PROPRE.name,
            price: COLON_PROPRE.price,
            image: COLON_PROPRE.image,
            quantity: qty
        });
        toast.success("Produit ajouté au panier !");
    };

    async function onSubmit(data: FormValues) {
        setSubmitting(true);
        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...data,
                    total: COLON_PROPRE.price * qty,
                    items: [{ name: COLON_PROPRE.name, quantity: qty, price: COLON_PROPRE.price }]
                })
            });

            if (!res.ok) throw new Error("Erreur");

            toast.success("Commande validée !", {
                description: "Vous serez contacté très bientôt pour la livraison.",
                duration: 6000,
            });
            form.reset();
            setIsOrdered(true);
            setTimeout(() => {
                document.getElementById('similar-products')?.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } catch (error) {
            toast.error("Erreur, veuillez réessayer.");
        } finally {
            setSubmitting(false);
        }
    }

    const discount = Math.round(((COLON_PROPRE.oldPrice - COLON_PROPRE.price) / COLON_PROPRE.oldPrice) * 100);

    return (
        <main className="min-h-screen selection:bg-primary/20 transition-colors bg-background text-foreground">
            {/* Minimal Header */}
            <div className="fixed top-0 w-full h-16 bg-background/80 backdrop-blur-xl z-50 border-b border-border/40 flex items-center justify-between px-4 md:px-8 shadow-sm">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors bg-white/50 px-3 py-1.5 rounded-full">
                    <ArrowLeft className="w-5 h-5" /> Retour
                </button>
                <div className="font-serif font-black text-2xl tracking-tight !text-primary bg-white/50 px-4 py-1 rounded-full">
                    Planète des Thés <span className="text-[#FF8C00] text-3xl">.</span>
                </div>
            </div>

            {/* Hero Section */}
            <section className="pt-24 pb-12 md:pt-32 md:pb-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="order-2 lg:order-1 space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                            <Sparkles className="w-4 h-4" /> Bestseller Détox
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold text-foreground leading-[1.1] tracking-tight">
                            Libérez votre corps des <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF8C00]">toxines accumulées.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-xl">
                            {COLON_PROPRE.description}
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {[
                                    "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop&crop=faces",
                                    "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?w=100&h=100&fit=crop&crop=faces",
                                    "https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?w=100&h=100&fit=crop&crop=faces",
                                    "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=100&h=100&fit=crop&crop=faces"
                                ].map((url, i) => (
                                    <img key={i} src={url} className="w-10 h-10 rounded-full border-2 border-background z-10 object-cover" alt="Client satisfait" />
                                ))}
                            </div>
                            <div className="text-sm">
                                <div className="flex text-[#FF8C00]">
                                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                                </div>
                                <span className="font-medium text-foreground/80">Recommandé par {COLON_PROPRE.reviews}+ clients</span>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button
                                onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
                                className="h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold shadow-xl shadow-primary/20 transition-transform hover:-translate-y-1"
                            >
                                Commander Maintenant
                            </Button>
                            <Button
                                onClick={handleAddToCart}
                                variant="outline"
                                className="h-14 px-8 rounded-full border-2 hover:bg-secondary text-base font-bold transition-transform hover:-translate-y-1"
                            >
                                <ShoppingCart className="w-5 h-5 mr-2" /> Ajouter au panier
                            </Button>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl rounded-full" />
                        <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-secondary border border-border/50 group">
                            <img
                                src={COLON_PROPRE.image}
                                alt={COLON_PROPRE.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/800x1000?text=Colon+Propre"; }}
                            />
                            <div className="absolute top-6 right-6 bg-[#FF8C00] text-white font-extrabold px-4 py-2 rounded-full shadow-lg rotate-3 z-10">
                                -{discount}%
                            </div>
                            <div className="absolute bottom-6 left-6 right-6 bg-background/80 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-xl flex justify-between items-center">
                                <div>
                                    <p className="text-sm font-semibold text-foreground/60 line-through">{COLON_PROPRE.oldPrice.toLocaleString("fr-FR")} Fcfa</p>
                                    <p className="text-3xl font-extrabold text-primary">{COLON_PROPRE.price.toLocaleString("fr-FR")} Fcfa</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF8C00]">Offre Limitée</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits & Ingredients */}
            <section className="py-20 bg-secondary/30 border-y border-border/50">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Symptoms relieved */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                            <ShieldCheck className="w-8 h-8 text-primary" /> Fini les tracas quotidiens
                        </h3>
                        <ul className="space-y-4">
                            {COLON_PROPRE.symptoms.map(s => (
                                <li key={s} className="flex items-center gap-4 bg-background p-4 rounded-2xl shadow-sm border border-border/40">
                                    <div className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium text-lg">{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Ingredients */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                            <Leaf className="w-8 h-8 text-primary" /> 100% Ingrédients Naturels
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {COLON_PROPRE.ingredients.map(ing => (
                                <div key={ing} className="bg-background p-6 rounded-2xl text-center shadow-sm border border-border/40 hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                                        <Leaf className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-bold text-lg">{ing}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* BLOG SECTION */}
            <section className="py-24 px-4 border-y border-border/10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="order-2 md:order-1 relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                            <img src={config.colon_blog_image1 || "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80"} alt="Blog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                        <div className="order-1 md:order-2 space-y-6">
                            <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-primary leading-tight">{config.colon_blog_title1}</h2>
                            <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90">{config.colon_blog_text1}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CARDS SECTION */}
            <section className="py-24 px-4 bg-primary/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-center mb-16 text-primary">{config.colon_cards_title}</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: config.colon_card1_title, text: config.colon_card1_text, icon: Sparkles },
                            { title: config.colon_card2_title, text: config.colon_card2_text, icon: ShieldCheck },
                            { title: config.colon_card3_title, text: config.colon_card3_text, icon: Heart }
                        ].map((card, i) => (
                            <div key={i} className="bg-card p-10 rounded-[2.5rem] shadow-xl shadow-primary/5 flex flex-col items-center text-center hover:-translate-y-2 transition-transform h-full border border-primary/10">
                                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                                    <card.icon className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-foreground">{card.title}</h3>
                                <p className="text-lg opacity-80 text-foreground">{card.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BLOG Part 2 */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="space-y-6 pr-0 md:pr-10">
                            <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-primary leading-tight">{config.colon_blog_title2}</h2>
                            <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90">{config.colon_blog_text2}</p>
                        </div>
                        <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                            <img src={config.colon_blog_image2 || "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"} alt="Blog 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 px-4 bg-[#FF8C00]/5 border-y border-[#FF8C00]/20">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-center mb-16 text-[#FF8C00]">{config.colon_testimonials_title}</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: config.colon_test1_name, text: config.colon_test1_text },
                            { name: config.colon_test2_name, text: config.colon_test2_text },
                            { name: config.colon_test3_name, text: config.colon_test3_text },
                        ].map((t, i) => (
                            <div key={i} className="bg-background p-10 rounded-[2.5rem] shadow-xl shadow-[#FF8C00]/10 border border-[#FF8C00]/20 relative flex flex-col">
                                <div className="absolute top-6 right-8 opacity-10">
                                    <Star className="w-24 h-24 text-[#FF8C00] fill-[#FF8C00]" />
                                </div>
                                <div className="flex text-[#FF8C00] mb-6 relative z-10">
                                    <Star className="w-6 h-6 fill-current" /><Star className="w-6 h-6 fill-current" /><Star className="w-6 h-6 fill-current" /><Star className="w-6 h-6 fill-current" /><Star className="w-6 h-6 fill-current" />
                                </div>
                                <p className="font-serif text-xl italic mb-10 text-foreground relative z-10 font-medium">"{t.text}"</p>
                                <div className="flex items-center gap-4 mt-auto relative z-10">
                                    <div className="w-14 h-14 bg-[#FF8C00]/20 rounded-full flex items-center justify-center font-extrabold text-2xl text-[#FF8C00] shadow-inner">{t.name?.charAt(0) || "U"}</div>
                                    <span className="font-extrabold text-lg text-foreground">{t.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Order Form Layout */}
            <section id="order-form" className="py-24 px-4 bg-background">
                <div className="max-w-4xl mx-auto bg-card border border-border/60 shadow-2xl rounded-[2.5rem] overflow-hidden">
                    <div className="bg-primary p-8 text-center md:text-left">
                        <h2 className="text-3xl font-serif font-bold text-primary-foreground mb-2">Passez votre commande directe</h2>
                        <p className="text-primary-foreground/80">Remplissez le formulaire ci-dessous pour recevoir votre soin à domicile. <br className="hidden md:block" />Paiement uniquement à la livraison.</p>
                    </div>
                    <div className="p-8 md:p-12">
                        <div className="flex items-center justify-between mb-8 pb-8 border-b border-border/60">
                            <div>
                                <p className="text-sm font-semibold text-foreground/50 mb-1">Produit sélectionné</p>
                                <p className="text-2xl font-bold font-serif">{COLON_PROPRE.name}</p>
                            </div>
                            <div className="flex items-center gap-4 bg-secondary p-2 rounded-full border border-border">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center rounded-full bg-background hover:text-primary transition shadow-sm">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="font-bold text-lg w-6 text-center">{qty}</span>
                                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-background hover:text-primary transition shadow-sm">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {isOrdered ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-serif font-bold text-primary mb-4">Commande Confirmée !</h3>
                                <p className="text-lg text-foreground/70 mb-8 max-w-lg mx-auto">
                                    Merci pour votre commande. Découvrez nos autres produits recommandés ci-dessous pour compléter votre cure.
                                </p>
                            </div>
                        ) : (
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="customer_name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Nom complet</FormLabel>
                                                <FormControl><Input placeholder="Ex: Koffi Kouadio" className="h-12" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="customer_phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Téléphone</FormLabel>
                                                <FormControl><Input type="tel" placeholder="Ex: +225 00000000" className="h-12" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="address"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Adresse de livraison complète</FormLabel>
                                                <FormControl><Textarea placeholder="Ville, commune, quartier, repères..." className="min-h-[100px] resize-none" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="pt-8">
                                    <div className="flex justify-between items-end mb-6 bg-secondary/30 p-6 rounded-2xl border border-border/50">
                                        <span className="text-lg font-medium">Prix total à payer :</span>
                                        <span className="text-3xl font-extrabold text-primary">{(COLON_PROPRE.price * qty).toLocaleString("fr-FR")} Fcfa</span>
                                    </div>
                                    <Button type="submit" disabled={submitting} className="w-full h-16 text-lg font-bold rounded-full shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                                        {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle2 className="h-6 w-6" />}
                                        <span suppressHydrationWarning>{submitting ? "Envoi en cours..." : "Confirmer ma commande directe"}</span>
                                    </Button>
                                    <p className="text-center text-sm text-foreground/50 mt-4 font-medium flex items-center justify-center gap-2">
                                        <Truck className="w-4 h-4" /> Livraison rapide et sécurisée.
                                    </p>
                                </div>
                            </form>
                        </Form>
                        )}
                    </div>
                </div>
            </section>

            {products && products.best && products.best.length > 0 && (
                <section id="similar-products" className="py-20 px-4 bg-secondary/20 border-t border-border/30">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-serif font-bold text-center mb-12">
                            {isOrdered ? "Associez avec nos autres soins" : "Découvrez nos autres soins"}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-center gap-8 mb-12">
                            {products.best.slice(0, 3).map(p => (
                                <Link href={`/boutique/${p.id}`} key={p.id} className="block group w-full lg:w-[320px]">
                                    <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                                            <img src={imgSrc(p.image, `/produits/${p.name.toLowerCase().replace(/\s+/g, '-')}.webp`)} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/400x300?text=${p.name.replace(/\s+/g, '+')}`; }} />
                                        </div>
                                        <div className="p-5 text-center">
                                            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{p.category}</p>
                                            <h3 className="text-lg font-serif font-bold mb-1">{p.name}</h3>
                                            <p className="text-lg font-extrabold text-foreground">{p.price.toLocaleString("fr-FR")} Fcfa</p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/boutique">
                                <Button size="lg" className="rounded-full font-bold px-8 shadow-md hover:-translate-y-1 transition-transform group gap-2">
                                    Voir plus de produits
                                    <ArrowLeft className="w-5 h-5 rotate-180 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
