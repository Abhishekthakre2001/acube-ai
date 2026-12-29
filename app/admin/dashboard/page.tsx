"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { jobsService } from "@/src/services/jobs.service";
import { blogsService } from "@/src/services/blogs.service";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    openRoles: 0,
    applications: 0,
    shortlisted: 0,
    activeBlogs: 0,
  });

  useEffect(() => {
    Promise.all([
      jobsService.listJobs().catch(() => []),
      jobsService.listApplications().catch(() => []),
      blogsService.listBlogs(false).catch(() => []),
    ]).then(([jobs, apps, blogs]) => {
      setStats({
        openRoles: jobs.filter((j) => Boolean(j.is_active)).length,
        applications: apps.length,
        shortlisted: apps.filter((a) => a.status === "Shortlisted").length,
        activeBlogs: blogs.filter((b) => Boolean(b.is_active)).length,
      });
    });
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome to Admin Dashboard</h2>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Open Roles", stats.openRoles, "/admin/openings"],
          ["Applications", stats.applications, "/admin/applications"],
          ["Shortlisted", stats.shortlisted, "/admin/applications"],
          ["Active Blogs", stats.activeBlogs, "/admin/blogs"],
        ].map(([label, value, href]) => (
          <Link
            key={String(label)}
            href={String(href)}
            className="rounded-2xl border border-border bg-surface p-6 transition hover:border-gold"
          >
            <p className="text-sm text-muted">{label}</p>
            <h3 className="mt-3 text-3xl font-bold">{value}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
