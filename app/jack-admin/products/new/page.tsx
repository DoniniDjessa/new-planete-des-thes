"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/image-uploader";
import { toast } from "sonner";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imageUrl, setImageUrl] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const productData = {
            name: formData.get("name"),
            type: formData.get("type") || "product",
            category: formData.get("category"),
            price: Number(formData.get("price")),
            old_price: formData.get("old_price") ? Number(formData.get("old_price")) : null,
            description: formData.get("description"),
            image: imageUrl, // Uses the URL from the uploader
            ingredients: formData.get("ingredients") ? String(formData.get("ingredients")).split(",").map(i => i.trim()) : [],
            symptoms: formData.get("symptoms") ? String(formData.get("symptoms")).split(",").map(i => i.trim()) : [],
            natural_percent: Number(formData.get("natural_percent") || 100),
            is_visible: true,
            rating: 5.0, // Default values
            reviews: 0,
        };

        try {
            const res = await fetch("/api/admin/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productData),
            });

            if (!res.ok) throw new Error("Erreur lors de la création du produit");

            toast.success("Produit créé avec succès !");
            router.push("/jack-admin"); // Adjust destination based on your admin routes
        } catch (error: any) {
            toast.error(error.message || "Une erreur est survenue");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-8">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/jack-admin">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold">Nouveau Produit</h1>
            </div>

            <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                <div className="p-6 md:p-8 space-y-8">
                    {/* Uploader Section */}
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Image du produit</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Ajoutez une image de haute qualité. Elle sera compressée automatiquement.
                        </p>
                        <ImageUploader onUploadSuccess={(url) => setImageUrl(url)} />
                    </div>

                    <hr className="border-border" />

                    {/* Product Details Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nom du produit</Label>
                                <Input id="name" name="name" required placeholder="Ex: Digest Health" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Catégorie</Label>
                                <Input id="category" name="category" required placeholder="Ex: Digestion, Détox" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="price">Prix (FCFA)</Label>
                                <Input id="price" name="price" type="number" required placeholder="Ex: 42000" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="old_price">Ancien Prix (FCFA, optionnel)</Label>
                                <Input id="old_price" name="old_price" type="number" placeholder="Ex: 52000" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="natural_percent">% Naturel</Label>
                                <Input id="natural_percent" name="natural_percent" type="number" min="0" max="100" defaultValue="100" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="type">Type</Label>
                            <select id="type" name="type" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50" defaultValue="product">
                                <option value="product">Produit</option>
                                <option value="kit">Kit</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description courte</Label>
                            <Textarea id="description" name="description" required placeholder="Description détaillée du produit..." rows={4} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="ingredients">Ingrédients (séparés par des virgules)</Label>
                                <Textarea id="ingredients" name="ingredients" placeholder="Aloe vera, Moringa, Curcuma..." rows={2} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="symptoms">Symptômes traités (séparés par virgules)</Label>
                                <Textarea id="symptoms" name="symptoms" placeholder="Ballonnements, Fatigue..." rows={2} />
                            </div>
                        </div>

                        <div className="flex justify-end pt-4 border-t">
                            <Button type="submit" disabled={isSubmitting || !imageUrl}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Enregistrement...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        {imageUrl ? "Enregistrer le produit" : "Uploader une image d'abord"}
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
