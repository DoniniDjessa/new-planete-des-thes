"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, UploadCloud, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

interface ImageUploaderProps {
    onUploadSuccess: (url: string) => void;
    defaultImage?: string;
    className?: string;
}

export function ImageUploader({
    onUploadSuccess,
    defaultImage,
    className = "",
}: ImageUploaderProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(defaultImage || null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Reset state
        setError(null);
        setIsUploading(true);

        // Show local preview immediately (before compression/upload)
        const localUrl = URL.createObjectURL(file);
        setPreviewUrl(localUrl);

        try {
            // 1. Compress Image
            const compressImage = (await import("@/lib/image-compression")).compressImage;
            const compressedFile = await compressImage(file);

            // 2. Upload to Supabase API
            const formData = new FormData();
            // append the compressed file, keeping the original file name
            formData.append("file", compressedFile, file.name);

            const res = await fetch("/api/admin/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to upload image");
            }

            // 3. Update preview to remote URL and notify parent
            setPreviewUrl(data.url);
            onUploadSuccess(data.url);
        } catch (err: any) {
            console.error(err);
            setError(err.message || "An error occurred during upload");
            setPreviewUrl(defaultImage || null); // Revert to previous image on error
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className={`space-y-4 ${className}`}>
            <div className="flex items-center gap-4">
                {previewUrl ? (
                    <div className="relative w-24 h-24 rounded-md overflow-hidden border border-border">
                        <Image
                            src={previewUrl}
                            alt="Preview"
                            fill
                            className="object-cover"
                        />
                        {isUploading && (
                            <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="w-24 h-24 rounded-md border border-dashed border-border flex items-center justify-center bg-muted/50">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                )}

                <div className="flex-1 space-y-2">
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                            disabled={isUploading}
                        />
                        <Button
                            type="button"
                            variant="outline"
                            disabled={isUploading}
                            className="w-full sm:w-auto"
                        >
                            {isUploading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Compression & Envoi...
                                </>
                            ) : (
                                <>
                                    <UploadCloud className="w-4 h-4 mr-2" />
                                    Choisir une image
                                </>
                            )}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        L'image sera automatiquement compressée pour optimiser le temps de chargement.
                    </p>
                    {error && <p className="text-sm text-destructive font-medium">{error}</p>}
                </div>
            </div>
        </div>
    );
}
