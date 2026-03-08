"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, Loader2, MapPin, Truck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCartStore } from "@/lib/cart-store";

const formSchema = z.object({
    customer_name: z.string().min(2, "Le nom complet est requis"),
    customer_phone: z.string().min(8, "Le numéro de téléphone est requis"),
    address: z.string().min(5, "L'adresse de livraison est requise"),
    notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CheckoutPage() {
    const router = useRouter();
    const { items, getTotalPrice, clearCart } = useCartStore();
    const [submitting, setSubmitting] = useState(false);

    // Prevent hydration issues
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            customer_name: "",
            customer_phone: "",
            address: "",
            notes: "",
        },
    });

    if (!mounted) return <div className="min-h-screen bg-background" />;

    // Redirect to cart if empty
    if (items.length === 0 && !submitting) {
        router.replace("/cart");
        return null;
    }

    const total = getTotalPrice();

    async function onSubmit(data: FormValues) {
        setSubmitting(true);
        try {
            const formattedItems = items.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            }));

            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...data,
                    total,
                    items: formattedItems
                })
            });

            if (!res.ok) throw new Error("Erreur lors de la commande");

            clearCart();
            toast.success("Commande validée !", {
                description: "Vous serez contacté très bientôt pour la livraison.",
                duration: 6000,
            });
            router.push("/");

        } catch (error) {
            toast.error("Erreur", { description: "Une erreur est survenue lors de la commande." });
            setSubmitting(false);
        }
    }

    return (
        <main className="min-h-screen flex flex-col bg-background">
            <div className="h-20 bg-background/95 backdrop-blur-md border-b border-border/40 flex items-center px-4 md:px-8 shrink-0 relative z-50">
                <button
                    onClick={() => router.back()}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/80 transition mr-4"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="flex-1">
                    <h1 className="font-serif text-xl md:text-2xl font-bold text-foreground">Validation de la commande</h1>
                </div>
            </div>

            <div className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                    {/* Left: Form */}
                    <div className="flex-1">
                        <div className="mb-8">
                            <h2 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2 mb-2">
                                <MapPin className="text-primary h-6 w-6" />
                                Informations de livraison
                            </h2>
                            <p className="text-sm text-foreground/60">Remplissez vos coordonnées pour être livré à domicile.</p>
                        </div>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <FormField
                                        control={form.control}
                                        name="customer_name"
                                        render={({ field }) => (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel className="text-foreground">Nom complet</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Ex: Koffi Kouadio" className="h-12 bg-background border-border" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="customer_phone"
                                        render={({ field }) => (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel className="text-foreground">Numéro de téléphone</FormLabel>
                                                <FormControl>
                                                    <Input type="tel" placeholder="Ex: +225 0102030405" className="h-12 bg-background border-border" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="address"
                                        render={({ field }) => (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel className="text-foreground">Adresse complète (Ville, Quartier...)</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Ex: Abidjan, Cocody Riviera 2 près de la pharmacie..."
                                                        className="min-h-24 resize-none bg-background border-border"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="notes"
                                        render={({ field }) => (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel className="text-foreground">Instructions particulières (Optionnel)</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Ex: Appelez-moi une fois arrivé..."
                                                        className="min-h-20 resize-none bg-background border-border"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="pt-6 hidden lg:block">
                                    <Button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold shadow-xl shadow-primary/20"
                                    >
                                        {submitting ? (
                                            <span className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Traitement en cours...</span>
                                        ) : (
                                            <span className="flex items-center gap-2"><CheckCircle2 className="h-6 w-6" /> Confirmer ma commande</span>
                                        )}
                                    </Button>
                                    <p className="text-center text-xs text-foreground/50 mt-4">Paiement en espèces ou mobile money à la livraison.</p>
                                </div>
                            </form>
                        </Form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="w-full lg:w-[420px] shrink-0">
                        <div className="bg-secondary/30 rounded-3xl p-6 md:p-8 border border-border/60 lg:sticky lg:top-28">
                            <h3 className="font-serif text-xl font-bold text-foreground mb-6">Votre commande</h3>

                            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 scrollbar-thin">
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="h-16 w-16 bg-secondary rounded-lg border border-border overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm line-clamp-2 leading-tight">{item.name}</p>
                                            <div className="flex justify-between mt-1 items-center">
                                                <span className="text-xs text-foreground/60">Qté: {item.quantity}</span>
                                                <span className="font-bold text-primary text-sm">{(item.price * item.quantity).toLocaleString("fr-FR")} F</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="h-px bg-border/60 w-full mb-6" />

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center text-sm font-medium text-foreground/70">
                                    <span>Sous-total</span>
                                    <span>{total.toLocaleString("fr-FR")} Fcfa</span>
                                </div>
                                <div className="flex justify-between items-center text-sm font-medium text-foreground/70">
                                    <span>Livraison</span>
                                    <span className="text-[#FF8C00]">À définir selon la zone</span>
                                </div>
                            </div>

                            <div className="h-px bg-border/60 w-full mb-6" />

                            <div className="flex justify-between items-end">
                                <span className="text-base font-bold text-foreground">Total estimé</span>
                                <span className="text-2xl font-extrabold text-primary">{total.toLocaleString("fr-FR")} Fcfa</span>
                            </div>

                            {/* Mobile submit button */}
                            <div className="mt-8 lg:hidden">
                                <Button
                                    onClick={() => form.handleSubmit(onSubmit)()}
                                    disabled={submitting}
                                    className="w-full h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold shadow-xl shadow-primary/20"
                                >
                                    {submitting ? (
                                        <span className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Traitement...</span>
                                    ) : (
                                        <span className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5" /> Confirmer ma commande</span>
                                    )}
                                </Button>
                                <p className="text-center text-[10px] text-foreground/50 mt-3">Paiement en espèces ou mobile money à la livraison.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
