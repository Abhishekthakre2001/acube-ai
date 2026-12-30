"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { jobsService } from "@/src/services/jobs.service";
import type {
  ApplicationStatus,
  JobApplicationRecord,
} from "@/src/types/jobs";

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<JobApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadApplications() {
    setLoading(true);
    setError("");
    try {
      const data = await jobsService.listApplications();
      setApplications(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load applications"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  async function handleStatus(id: number, status: ApplicationStatus) {
    try {
      await jobsService.updateApplicationStatus(id, status);
      await loadApplications();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update application"
      );
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this application?")) return;
    try {
      await jobsService.deleteApplication(id);
      await loadApplications();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete application"
      );
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">
        Job Applications ({applications.length})
      </h2>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading applications...</p>
      ) : applications.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
          No applications received yet.
        </p>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold">{app.applicant_name}</h4>
                  <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-xs font-semibold">
                    {app.job_title}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  {app.applicant_email} · {app.applicant_phone}
                  {app.experience ? ` · Exp: ${app.experience}` : ""}
                </p>
                {app.resume_url ? (
                  <Link
                    href={
                      app.resume_url.startsWith("/uploads/")
                        ? `${(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1").replace(/\/api\/v1\/?$/, "")}${app.resume_url}`
                        : app.resume_url
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    View Resume
                  </Link>
                ) : (
                  <span className="text-xs text-muted">No resume uploaded</span>
                )}
                {app.cover_note && (
                  <p className="text-xs text-muted">{app.cover_note}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={app.status}
                  onChange={(e) =>
                    handleStatus(app.id, e.target.value as ApplicationStatus)
                  }
                  className="rounded-full border border-border bg-transparent px-3 py-1.5 text-xs font-semibold outline-none focus:border-gold"
                >
                  <option value="New">New</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleDelete(app.id)}
                  className="rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
