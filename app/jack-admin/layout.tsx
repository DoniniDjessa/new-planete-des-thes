"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const LOGIN_PATH = "/jack-admin/login";

function getAuth(): boolean {
    try {
        return sessionStorage.getItem("itna_admin_auth") === "true";
    } catch {
        // sessionStorage not available (SSR context guard, though this is a client component)
        return false;
    }
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const isLoginPage = pathname === LOGIN_PATH;
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        if (isLoginPage) {
            setAuthorized(true);
            return;
        }
        if (!getAuth()) {
            router.replace(LOGIN_PATH);
        } else {
            setAuthorized(true);
        }
    }, [pathname, isLoginPage, router]);

    // While checking auth on non-login pages, show dark spinner
    if (!authorized && !isLoginPage) {
        return (
            <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
                <div className="h-8 w-8 rounded-full border-2 border-white/20 border-t-white animate-spin" />
            </div>
        );
    }

    return <>{children}</>;
}
