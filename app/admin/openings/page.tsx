"use client";

import { FormEvent, useEffect, useState } from "react";
import { jobsService } from "@/src/services/jobs.service";
import type { CreateJobPayload, JobRecord, JobType } from "@/src/types/jobs";

const emptyForm: CreateJobPayload = {
  team: "",
  title: "",
  exp: "",
  type: "Full Time",
  place: "Nagpur / Hybrid",
  tags: "",
  overview: "",
  responsibilities: "",
  required_skills: "",
  good_to_have: "",
  what_you_learn: "",
  is_active: true,
};

const inputCls =
  "w-full rounded-xl border border-border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-gold";

export default function AdminOpeningsPage() {
  const [jobs, setJobs] = useState<JobRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<CreateJobPayload>(emptyForm);
  const [saving, setSaving] = useState(false);

  async function loadJobs() {
    setLoading(true);
    setError("");
    try {
      const data = await jobsService.listJobs();
      setJobs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load openings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(job: JobRecord) {
    setEditingId(job.id);
    setForm({
      team: job.team,
      title: job.title,
      exp: job.exp,
      type: job.type,
      place: job.place,
      tags: job.tags || "",
      overview: job.overview,
      responsibilities: job.responsibilities,
      required_skills: job.required_skills,
      good_to_have: job.good_to_have || "",
      what_you_learn: job.what_you_learn || "",
      is_active: Boolean(job.is_active),
    });
    setShowForm(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        await jobsService.updateJob(editingId, form);
      } else {
        await jobsService.createJob(form);
      }
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save opening");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(job: JobRecord) {
    try {
      await jobsService.toggleJobStatus(job.id, !Boolean(job.is_active));
      await loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this job opening?")) return;
    try {
      await jobsService.deleteJob(id);
      await loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete opening");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Job Openings ({jobs.length})</h2>
        <button
          type="button"
          onClick={openCreate}
          className="btn-gold rounded-full px-5 py-2.5 text-sm font-semibold"
        >
          + Add Job / Internship
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-gold/40 bg-surface p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">
              {editingId ? "Edit Job Opening" : "Create Job Opening"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-sm text-muted hover:text-foreground"
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              required
              placeholder="Team / Department (e.g. AI Engineering)"
              value={form.team}
              onChange={(e) => setForm({ ...form, team: e.target.value })}
              className={inputCls}
            />
            <input
              required
              placeholder="Job Title (e.g. AI Engineer Intern)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputCls}
            />
            <input
              required
              placeholder="Experience (e.g. 2-3 Years or Intern / Fresher)"
              value={form.exp}
              onChange={(e) => setForm({ ...form, exp: e.target.value })}
              className={inputCls}
            />
            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value as JobType })
              }
              className={inputCls}
            >
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
            </select>
            <input
              required
              placeholder="Location (e.g. Nagpur / Hybrid)"
              value={form.place}
              onChange={(e) => setForm({ ...form, place: e.target.value })}
              className={inputCls}
            />
            <input
              placeholder="Tags (pipe | separated, e.g. Python|LLM|RAG)"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              className={inputCls}
            />
          </div>

          <textarea
            required
            rows={3}
            placeholder="Job Description / Overview *"
            value={form.overview}
            onChange={(e) => setForm({ ...form, overview: e.target.value })}
            className={inputCls}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <textarea
              required
              rows={3}
              placeholder="Key Responsibilities (pipe | separated) *"
              value={form.responsibilities}
              onChange={(e) =>
                setForm({ ...form, responsibilities: e.target.value })
              }
              className={inputCls}
            />
            <textarea
              required
              rows={3}
              placeholder="Required Skills (pipe | separated) *"
              value={form.required_skills}
              onChange={(e) =>
                setForm({ ...form, required_skills: e.target.value })
              }
              className={inputCls}
            />
            <textarea
              rows={2}
              placeholder="Good to Have (pipe | separated)"
              value={form.good_to_have}
              onChange={(e) =>
                setForm({ ...form, good_to_have: e.target.value })
              }
              className={inputCls}
            />
            <textarea
              rows={2}
              placeholder="What You Will Learn (pipe | separated)"
              value={form.what_you_learn}
              onChange={(e) =>
                setForm({ ...form, what_you_learn: e.target.value })
              }
              className={inputCls}
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(form.is_active)}
              onChange={(e) =>
                setForm({ ...form, is_active: e.target.checked })
              }
            />
            Active (visible as Open on Careers page)
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Job" : "Create Job"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading openings...</p>
      ) : jobs.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
          No job openings yet. Click &ldquo;+ Add Job / Internship&rdquo; to create one.
        </p>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => {
            const active = Boolean(job.is_active);
            return (
              <div
                key={job.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase text-accent">
                      {job.team}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        active
                          ? "bg-green-500/10 text-green-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {active ? "Active" : "Inactive"}
                    </span>
                    <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-xs">
                      {job.type}
                    </span>
                  </div>
                  <h4 className="mt-1 text-lg font-bold">{job.title}</h4>
                  <p className="text-xs text-muted">
                    {job.exp} · {job.place}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(job)}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:border-gold"
                  >
                    {active ? "Set Inactive" : "Set Active"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(job)}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:border-gold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(job.id)}
                    className="rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
