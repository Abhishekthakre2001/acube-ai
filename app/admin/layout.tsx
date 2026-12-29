"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/src/components/layout/AdminLayout";
import { authService } from "@/src/services/auth.service";

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      const token =
        typeof window !== "undefined"
          ? sessionStorage.getItem("auth_token")
          : null;

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const user = await authService.me();
        if (!active) return;

        if (!user || user.role?.toLowerCase() !== "admin") {
          sessionStorage.removeItem("auth_token");
          router.replace("/login");
          return;
        }

        setAuthorized(true);
      } catch {
        if (!active) return;
        sessionStorage.removeItem("auth_token");
        router.replace("/login");
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSignOut() {
    await authService.logout();
    router.replace("/login");
    router.refresh();
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted">Verifying admin access...</p>
      </div>
    );
  }

  return <AdminLayout onSignOut={handleSignOut}>{children}</AdminLayout>;
}
