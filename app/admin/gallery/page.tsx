
"use client";

import { FormEvent, useEffect, useState } from "react";
import { galleryService } from "@/src/services/gallery.service";
import type { GalleryItem } from "@/src/types/gallery";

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

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Gallery details
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");

  // Gallery image
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState("");

  async function loadGallery() {
    try {
      setLoading(true);
      setError("");

      const data = await galleryService.listGallery();
      setGallery(data);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to load gallery"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGallery();
  }, []);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setShortDescription("");
    setImageFile(null);
    setExistingImage("");
    setError("");

    const fileInput = document.getElementById(
      "gallery-image"
    ) as HTMLInputElement | null;

    if (fileInput) fileInput.value = "";
  }

  function startEdit(item: GalleryItem) {
    setEditingId(item.id);

    setTitle(item.title || "");
    setShortDescription(item.short_description || "");
    setExistingImage(item.image_url || "");
    setImageFile(null);

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0] || null;

    if (file && !file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      setImageFile(null);
      return;
    }

    setError("");
    setImageFile(file);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!editingId && !imageFile) {
      setError("Please select a gallery image.");
      return;
    }

    const fd = new FormData();

    fd.append("title", title.trim());
    fd.append("short_description", shortDescription.trim());

    if (imageFile) {
      fd.append("image", imageFile);
    }

    try {
      setSubmitting(true);

      if (editingId) {
        const updated = await galleryService.updateGallery(editingId, fd);

        setGallery((prev) =>
          prev.map((item) =>
            item.id === editingId ? updated : item
          )
        );
      } else {
        const created = await galleryService.createGallery(fd);

        setGallery((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err: any) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
        (err instanceof Error ? err.message : "Failed to save gallery item")
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this gallery item?")) {
      return;
    }

    try {
      await galleryService.deleteGallery(id);

      setGallery((prev) =>
        prev.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to delete gallery item"
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">
          Gallery
        </h1>

        <p className="mt-1 text-sm text-muted">
          Add, update, and manage your gallery images and descriptions.
        </p>
      </div>

      {/* Gallery Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-border bg-surface p-6"
      >
        <div>
          <h2 className="text-lg font-bold">
            {editingId ? "Update Gallery Item" : "Add New Gallery Item"}
          </h2>

          <p className="mt-1 text-xs text-muted">
            Fill in the gallery information below.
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
            01. Gallery Information
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Gallery Title *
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
              Short Description *
            </label>

            <textarea
              required
              maxLength={400}
              rows={4}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Write a short description about this gallery image..."
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
            />

            <p className="mt-1 text-right text-xs text-muted">
              {shortDescription.length}/400
            </p>
          </div>
        </div>

        {/* Gallery Image */}
        <div className="space-y-3">
          <h3 className="border-b border-border pb-2 text-sm font-bold">
            02. Gallery Image
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Upload Image *
            </label>

            <input
              id="gallery-image"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.gif"
              required={!editingId}
              onChange={handleImageChange}
              className="w-full rounded-xl border border-border bg-transparent px-4 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gold/15 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent"
            />

            <p className="mt-1 text-xs text-muted">
              {editingId
                ? "Leave empty to keep the existing image. Selecting a new image replaces it."
                : "Select one image for this gallery item."}
            </p>
          </div>

          {existingImage && (
            <div>
              <p className="mb-2 text-xs font-semibold text-muted">
                Existing Image
              </p>

              <img
                src={resolveImageUrl(existingImage)}
                alt="Existing gallery"
                className="h-36 w-56 rounded-xl border border-border object-cover"
              />
            </div>
          )}

          {imageFile && (
            <p className="text-xs text-muted">
              Selected image: {imageFile.name}
            </p>
          )}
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
                ? "Update Gallery"
                : "Add Gallery"}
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

      {/* Gallery List */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold">
            All Gallery Items
          </h2>

          <p className="text-xs text-muted">
            Manage your existing gallery records.
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-muted">
            Loading gallery...
          </p>
        ) : gallery.length === 0 ? (
          <p className="text-sm text-muted">
            No gallery items added yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="relative h-44 bg-black/5">
                  {item.image_url && (
                    <img
                      src={resolveImageUrl(item.image_url)}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-1 line-clamp-3 text-xs text-muted">
                    {item.short_description}
                  </p>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:border-gold"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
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
    </div>
  );
}
