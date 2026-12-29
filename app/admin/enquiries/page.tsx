"use client";

import { useEffect, useState } from "react";
import {
  enquiriesService,
  type EnquiryRecord,
  type EnquiryStatus,
} from "@/src/services/enquiries.service";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadEnquiries() {
    setLoading(true);
    setError("");
    try {
      const data = await enquiriesService.listEnquiries();
      setEnquiries(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load enquiries"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnquiries();
  }, []);

  async function handleStatus(id: number, status: EnquiryStatus) {
    try {
      await enquiriesService.updateEnquiryStatus(id, status);
      await loadEnquiries();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update enquiry"
      );
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this enquiry?")) return;
    try {
      await enquiriesService.deleteEnquiry(id);
      await loadEnquiries();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete enquiry"
      );
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Enquiries ({enquiries.length})</h2>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading enquiries...</p>
      ) : enquiries.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
          No enquiries received yet.
        </p>
      ) : (
        <div className="space-y-3">
          {enquiries.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold">{item.name}</h4>
                  <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-xs font-semibold">
                    {item.service}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  {item.email} · {item.contact} · {item.city}
                </p>
                <p className="text-sm text-muted">{item.requirement}</p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={item.status}
                  onChange={(e) =>
                    handleStatus(item.id, e.target.value as EnquiryStatus)
                  }
                  className="rounded-full border border-border bg-transparent px-3 py-1.5 text-xs font-semibold outline-none focus:border-gold"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Closed">Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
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
