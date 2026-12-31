
"use client";

import { FormEvent, useEffect, useState } from "react";
import { eventsService } from "@/src/services/events.service";
import type { EventRecord, VisitingTeamMember } from "@/src/types/events";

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

const EMPTY_TEAM: VisitingTeamMember = {
  name: "",
  designation: "",
};

function resolveImageUrl(url: string) {
  if (!url) return "";

  if (url.startsWith("/uploads/")) {
    const base = (
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:5000/api/v1"
    ).replace(/\/api\/v1\/?$/, "");

    return `${base}${url}`;
  }

  return url;
}

function getEventImages(event: EventRecord): string[] {
  if (Array.isArray(event.images)) return event.images;

  if (typeof event.images === "string") {
    try {
      const parsed = JSON.parse(event.images);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  // Backward compatibility with old API response
  return event.image_url ? [event.image_url] : [];
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Basic event details
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [dates, setDates] = useState("");
  const [location, setLocation] = useState("");
  const [representedBy, setRepresentedBy] = useState("");

  // Event details
  const [overview, setOverview] = useState("");
  const [linkedinPostUrl, setLinkedinPostUrl] = useState("");
  const [icon, setIcon] = useState("bi-calendar-event");

  // Dynamic fields
  const [visitingTeam, setVisitingTeam] = useState<VisitingTeamMember[]>([
    { ...EMPTY_TEAM },
  ]);

  const [highlights, setHighlights] = useState<string[]>([""]);

  // Multiple images
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);

  async function loadEvents() {
    try {
      setLoading(true);
      setError("");

      const data = await eventsService.listEvents();
      setEvents(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load events"
      );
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
    setShortDescription("");
    setDates("");
    setLocation("");
    setRepresentedBy("");
    setOverview("");
    setLinkedinPostUrl("");
    setIcon("bi-calendar-event");

    setVisitingTeam([{ ...EMPTY_TEAM }]);
    setHighlights([""]);

    setImageFiles([]);
    setExistingImages([]);

    setError("");
  }

  function startEdit(ev: EventRecord) {
    setEditingId(ev.id);

    setTitle(ev.title || "");
    setShortDescription(ev.short_description || "");
    setDates(ev.dates || "");
    setLocation(ev.location || "");
    setRepresentedBy(ev.represented_by || "");
    setOverview(ev.overview || "");
    setLinkedinPostUrl(ev.linkedin_post_url || "");
    setIcon(ev.icon || "bi-calendar-event");

    setVisitingTeam(
      ev.visiting_team?.length
        ? ev.visiting_team.map((member) => ({ ...member }))
        : [{ ...EMPTY_TEAM }]
    );

    setHighlights(
      ev.highlights?.length ? [...ev.highlights] : [""]
    );

    setExistingImages(getEventImages(ev));
    setImageFiles([]);

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function addVisitingMember() {
    setVisitingTeam((prev) => [...prev, { ...EMPTY_TEAM }]);
  }

  function removeVisitingMember(index: number) {
    setVisitingTeam((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  function updateVisitingMember(
    index: number,
    field: keyof VisitingTeamMember,
    value: string
  ) {
    setVisitingTeam((prev) =>
      prev.map((member, i) =>
        i === index ? { ...member, [field]: value } : member
      )
    );
  }

  function addHighlight() {
    setHighlights((prev) => [...prev, ""]);
  }

  function removeHighlight(index: number) {
    setHighlights((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  function updateHighlight(index: number, value: string) {
    setHighlights((prev) =>
      prev.map((item, i) => (i === index ? value : item))
    );
  }

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(e.target.files || []);

    if (files.length > 10) {
      setError("You can upload a maximum of 10 images.");
      e.target.value = "";
      return;
    }

    setError("");
    setImageFiles(files);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!editingId && imageFiles.length === 0) {
      setError("Please select at least one event image.");
      return;
    }

    if (editingId && existingImages.length === 0 && imageFiles.length === 0) {
      setError("Please select at least one event image.");
      return;
    }

    const validTeam = visitingTeam
      .filter(
        (member) =>
          member.name.trim() && member.designation.trim()
      )
      .map((member) => ({
        name: member.name.trim(),
        designation: member.designation.trim(),
      }));

    const validHighlights = highlights
      .map((item) => item.trim())
      .filter(Boolean);

    const fd = new FormData();

    fd.append("title", title.trim());
    fd.append("short_description", shortDescription.trim());
    fd.append("dates", dates.trim());
    fd.append("location", location.trim());
    fd.append("represented_by", representedBy.trim());
    fd.append("overview", overview.trim());
    fd.append("linkedin_post_url", linkedinPostUrl.trim());
    fd.append("visiting_team", JSON.stringify(validTeam));
    fd.append("highlights", JSON.stringify(validHighlights));

    // Backend expects multiple files under the same "images" field.
    imageFiles.forEach((file) => {
      fd.append("images", file);
    });

    try {
      setSubmitting(true);

      if (editingId) {
        const updated = await eventsService.updateEvent(editingId, fd);

        setEvents((prev) =>
          prev.map((item) =>
            item.id === editingId ? updated : item
          )
        );
      } else {
        const created = await eventsService.createEvent(fd);

        setEvents((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save event"
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await eventsService.deleteEvent(id);

      setEvents((prev) =>
        prev.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete event"
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">
          Events
        </h1>

        <p className="mt-1 text-sm text-muted">
          Add, update, and manage event details, visiting teams,
          highlights, and event galleries.
        </p>
      </div>

      {/* Event Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-border bg-surface p-6"
      >
        <div>
          <h2 className="text-lg font-bold">
            {editingId ? "Update Event" : "Add New Event"}
          </h2>

          <p className="mt-1 text-xs text-muted">
            Fill in the complete event information below.
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="border-b border-border pb-2 text-sm font-bold">
            01. Basic Information
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted">
                Event Title *
              </label>

              <input
                required
                maxLength={150}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. International Business Summit"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-muted">
                Event Date / Date Range *
              </label>

              <input
                required
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g. 12–14 December 2026"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-muted">
                Location *
              </label>

              <input
                required
                maxLength={255}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Mumbai, India"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-muted">
                Represented By *
              </label>

              <input
                required
                maxLength={255}
                value={representedBy}
                onChange={(e) => setRepresentedBy(e.target.value)}
                placeholder="e.g. Acube AI Management Team"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Short Description *
            </label>

            <textarea
              required
              maxLength={400}
              rows={3}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Write a short description about this event..."
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
            />

            <p className="mt-1 text-right text-xs text-muted">
              {shortDescription.length}/400
            </p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Bootstrap Icon
            </label>

            <div className="flex items-center gap-2">
              <input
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

        {/* Event Images */}
        <div className="space-y-3">
          <h3 className="border-b border-border pb-2 text-sm font-bold">
            02. Event Images
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Upload Event Images * (Maximum 10)
            </label>

            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp,.gif"
              onChange={handleImageChange}
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gold/15 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent"
            />

            <p className="mt-1 text-xs text-muted">
              {editingId
                ? "Leave empty to keep existing images. Uploading new images replaces the existing gallery."
                : "Select multiple images for your event gallery."}
            </p>
          </div>

          {existingImages.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold text-muted">
                Existing Images
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {existingImages.map((image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={resolveImageUrl(image)}
                    alt={`Event image ${index + 1}`}
                    className="h-28 w-full rounded-xl border border-border object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {imageFiles.length > 0 && (
            <p className="text-xs text-muted">
              {imageFiles.length} new image(s) selected.
            </p>
          )}
        </div>

        {/* Visiting Team */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h3 className="text-sm font-bold">
              03. Visiting Team
            </h3>

            <button
              type="button"
              onClick={addVisitingMember}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:border-gold"
            >
              + Add Member
            </button>
          </div>

          {visitingTeam.map((member, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-border p-4 sm:grid-cols-[1fr_1fr_auto]"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-muted">
                  Member Name
                </label>

                <input
                  value={member.name}
                  onChange={(e) =>
                    updateVisitingMember(index, "name", e.target.value)
                  }
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-muted">
                  Designation
                </label>

                <input
                  value={member.designation}
                  onChange={(e) =>
                    updateVisitingMember(
                      index,
                      "designation",
                      e.target.value
                    )
                  }
                  placeholder="e.g. Managing Director"
                  className="w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-gold"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => removeVisitingMember(index)}
                  className="w-full rounded-lg border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-500/10 sm:w-auto"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="space-y-3">
          <h3 className="border-b border-border pb-2 text-sm font-bold">
            04. Event Overview
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Detailed Overview *
            </label>

            <textarea
              required
              rows={7}
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              placeholder="Write the complete event overview, purpose, activities, and experience..."
              className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Highlights */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h3 className="text-sm font-bold">
              05. Event Highlights
            </h3>

            <button
              type="button"
              onClick={addHighlight}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:border-gold"
            >
              + Add Highlight
            </button>
          </div>

          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              <span className="text-sm text-muted">
                {index + 1}.
              </span>

              <input
                value={highlight}
                onChange={(e) =>
                  updateHighlight(index, e.target.value)
                }
                placeholder="Enter an event highlight..."
                className="w-full rounded-lg border border-border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-gold"
              />

              <button
                type="button"
                onClick={() => removeHighlight(index)}
                className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-500/10"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* LinkedIn */}
        <div className="space-y-3">
          <h3 className="border-b border-border pb-2 text-sm font-bold">
            06. Social Media
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              LinkedIn Post URL
            </label>

            <input
              type="url"
              maxLength={500}
              value={linkedinPostUrl}
              onChange={(e) => setLinkedinPostUrl(e.target.value)}
              placeholder="https://www.linkedin.com/posts/..."
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Form Buttons */}
        <div className="flex flex-wrap gap-3 border-t border-border pt-5">
          <button
            type="submit"
            disabled={submitting}
            className="btn-gold rounded-xl px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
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
              className="rounded-xl border border-border px-6 py-2.5 text-sm font-semibold hover:border-gold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Event List */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold">All Events</h2>
          <p className="text-xs text-muted">
            Manage your existing event records.
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-muted">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="text-sm text-muted">
            No events added yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => {
              const images = getEventImages(ev);

              return (
                <div
                  key={ev.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface"
                >
                  <div className="relative h-44 bg-black/5">
                    {images[0] && (
                      <img
                        src={resolveImageUrl(images[0])}
                        alt={ev.title}
                        className="h-full w-full object-cover"
                      />
                    )}

                    <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-black/70 text-[#fbe85a]">
                      <i className={`bi ${ev.icon || "bi-calendar-event"}`} />
                    </span>

                    {images.length > 1 && (
                      <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2 py-1 text-xs text-white">
                        +{images.length - 1} images
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold">{ev.title}</h3>

                    <p className="mt-1 line-clamp-2 text-xs text-muted">
                      {ev.short_description}
                    </p>

                    <div className="mt-3 space-y-1 text-xs text-muted">
                      {ev.dates && (
                        <p>
                          <i className="bi bi-calendar3 mr-2" />
                          {ev.dates}
                        </p>
                      )}

                      {ev.location && (
                        <p>
                          <i className="bi bi-geo-alt mr-2" />
                          {ev.location}
                        </p>
                      )}

                      <p>
                        <i className="bi bi-people mr-2" />
                        {ev.visiting_team?.length || 0} visiting members
                      </p>
                    </div>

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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
