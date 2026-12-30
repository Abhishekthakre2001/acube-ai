
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminHeader from "./AdminHeader";
import AdminSidebar, { View } from "./AdminSidebar";

type Props = {
  children: React.ReactNode;
  newEnquiries?: number;
  newApplications?: number;
  onSignOut?: () => void;
};

export default function AdminLayout({
  children,
  newEnquiries = 0,
  newApplications = 0,
  onSignOut,
}: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const view: View = pathname.includes("/admin/openings")
    ? "openings"
    : pathname.includes("/admin/applications")
    ? "applications"
    : pathname.includes("/admin/enquiries")
    ? "enquiries"
    : pathname.includes("/admin/blogs")
    ? "blogs"
    : pathname.includes("/admin/events")
    ? "events"
    : "overview";

  function handleNavigate(next: View) {
    setMenuOpen(false);
    if (next === "openings") router.push("/admin/openings");
    else if (next === "applications") router.push("/admin/applications");
    else if (next === "enquiries") router.push("/admin/enquiries");
    else if (next === "blogs") router.push("/admin/blogs");
    else if (next === "events") router.push("/admin/events");
    else router.push("/admin/dashboard");
  }

  const title = view === "overview" ? "Dashboard" : view;

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[260px_1fr]">

      <AdminSidebar
        view={view}
        onChange={handleNavigate}
        newEnquiries={newEnquiries}
        newApplications={newApplications}
        onSignOut={onSignOut}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="min-w-0">
        <AdminHeader
          title={title}
          showSearch={view === "applications"}
          query={query}
          onQuery={setQuery}
          onMenu={() => setMenuOpen(true)}
        />

        <main className="min-h-screen p-4 sm:p-8">
          {children}
        </main>
      </div>

    </div>
  );
}
