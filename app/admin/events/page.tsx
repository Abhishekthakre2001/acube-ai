"use client";

import { FormEvent, useEffect, useState } from "react";
import { eventsService } from "@/src/services/events.service";
import type { EventRecord } from "@/src/types/events";

const BOOTSTRAP_ICONS = [
  "bi-calendar-event",
  "bi-stars",
  "bi-trophy",
  "bi-people",
  "bi-lightbulb",
  "bi-heart",
  "bi-camera",
  "bi-mic",
  "bi-rocket-takeoff",
  "bi-award",
  "bi-cake2",
  "bi-music-note-beamed",
];

function resolveImageUrl(url: string) {
  if (!url) return "";
  if (url.startsWith("/uploads/")) {
    const base = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"
    ).replace(/\/api\/v1\/?$/, "");
    return `${base}${url}`;
  }
  return url;
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("bi-calendar-event");
  const [imageFile, setImageFile] = useState<File | null>(null);

  async function loadEvents() {
    try {
      setLoading(true);
      const data = await eventsService.listEvents();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setIcon("bi-calendar-event");
    setImageFile(null);
  }

  function startEdit(ev: EventRecord) {
    setEditingId(ev.id);
    setTitle(ev.title);
    setDescription(ev.description);
    setIcon(ev.icon || "bi-calendar-event");
    setImageFile(null);
    setError("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!editingId && !imageFile) {
      setError("Please select an event image.");
      return;
    }

    const fd = new FormData();
    fd.append("title", title.trim());
    fd.append("description", description.trim());
    fd.append("icon", icon.trim() || "bi-calendar-event");
    if (imageFile) {
      fd.append("image", imageFile);
    }

    try {
      setSubmitting(true);
      if (editingId) {
        const updated = await eventsService.updateEvent(editingId, fd);
        setEvents((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
      } else {
        const created = await eventsService.createEvent(fd);
        setEvents((prev) => [created, ...prev]);
      }
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save event");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this event?")) return;
    try {
      await eventsService.deleteEvent(id);
      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete event");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Life at Acube AI — Events</h1>
        <p className="mt-1 text-sm text-muted">
          Add, update, or delete event moments shown on the Life at Acube AI page.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-border bg-surface p-6"
      >
        <h2 className="text-lg font-bold">
          {editingId ? "Update Event" : "Add New Event"}
        </h2>

        {error && (
          <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-500">
            {error}
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Short Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Annual Hackathon"
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Bootstrap Icon (e.g. bi-calendar-event)
            </label>
            <div className="flex items-center gap-2">
              <input
                required
                list="bootstrap-icons-list"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="bi-calendar-event"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
              />
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-accent">
                <i className={`bi ${icon}`} />
              </span>
            </div>
            <datalist id="bootstrap-icons-list">
              {BOOTSTRAP_ICONS.map((ic) => (
                <option key={ic} value={ic} />
              ))}
            </datalist>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-muted">
            Short Description
          </label>
          <textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the event..."
            className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-muted">
            Event Image {editingId ? "(leave empty to keep current)" : ""}
          </label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.gif"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="w-full rounded-xl border border-border bg-transparent px-4 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gold/15 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="btn-gold rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {submitting
              ? "Saving..."
              : editingId
              ? "Update Event"
              : "Add Event"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold hover:border-gold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-sm text-muted">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-sm text-muted">No events added yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div
                className="relative h-44 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${resolveImageUrl(ev.image_url)}')`,
                }}
              >
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-black/70 text-[#fbe85a]">
                  <i className={`bi ${ev.icon}`} />
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold">{ev.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {ev.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(ev)}
                    className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:border-gold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(ev.id)}
                    className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
