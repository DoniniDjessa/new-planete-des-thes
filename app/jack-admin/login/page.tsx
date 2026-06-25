"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Lock } from "lucide-react";

export default function AdminLogin() {
    const router = useRouter();
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate a simple admin authentication for now
        // Replace with real auth if needed
        if (password === "0004") {
            sessionStorage.setItem("pdt_admin_auth", "true");
            toast.success("Connexion réussie");
            router.push("/jack-admin");
        } else {
            toast.error("Mot de passe incorrect");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
            <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl">
                <div className="flex justify-center mb-6">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <Lock className="text-primary w-6 h-6" />
                    </div>
                </div>
                <h1 className="text-2xl font-bold text-center text-white mb-2">Planète des Thés — Admin</h1>
                <p className="text-slate-400 text-center text-sm mb-6">Connectez-vous pour continuer</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <Input
                            type="password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Se connecter
                    </Button>
                </form>
            </div>
        </div>
    );
}
