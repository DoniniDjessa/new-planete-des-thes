"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const auth = sessionStorage.getItem("itna_admin_auth");
        if (!auth && pathname !== "/jack-admin/login") {
            router.replace("/jack-admin/login");
        } else {
            setChecking(false);
        }
    }, [pathname, router]);

    if (checking && pathname !== "/jack-admin/login") {
        return (
            <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
                <div className="h-8 w-8 rounded-full border-2 border-white/20 border-t-white animate-spin" />
            </div>
        );
    }

    return <>{children}</>;
}
