"use client";

import { FormEvent, useEffect, useState } from "react";
import { blogsService } from "@/src/services/blogs.service";
import QuillEditor from "@/src/components/ui/QuillEditor";
import type { BlogRecord, CreateBlogPayload } from "@/src/types/blogs";

const emptyBlogForm: CreateBlogPayload = {
  title: "",
  short_description: "",
  blog_type: "",
  read_time: "5 min",
  content: "",
  is_active: true,
};

const inputCls =
  "w-full rounded-xl border border-border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-gold";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<CreateBlogPayload>(emptyBlogForm);
  const [saving, setSaving] = useState(false);

  async function loadBlogs() {
    setLoading(true);
    setError("");
    try {
      const data = await blogsService.listBlogs(false);
      setBlogs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBlogs();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyBlogForm);
    setShowForm(true);
  }

  function openEdit(blog: BlogRecord) {
    setEditingId(blog.id);
    setForm({
      title: blog.title,
      short_description: blog.short_description,
      blog_type: blog.blog_type,
      read_time: blog.read_time,
      content: blog.content,
      is_active: Boolean(blog.is_active),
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
        await blogsService.updateBlog(editingId, form);
      } else {
        await blogsService.createBlog(form);
      }
      setShowForm(false);
      setEditingId(null);
      setForm(emptyBlogForm);
      await loadBlogs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save blog");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(blog: BlogRecord) {
    try {
      await blogsService.toggleBlogStatus(blog.id, !Boolean(blog.is_active));
      await loadBlogs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this blog post?")) return;
    try {
      await blogsService.deleteBlog(id);
      await loadBlogs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete blog");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Blogs ({blogs.length})</h2>
        <button
          type="button"
          onClick={openCreate}
          className="btn-gold rounded-full px-5 py-2.5 text-sm font-semibold"
        >
          + Add Blog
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
              {editingId ? "Edit Blog" : "Create Blog"}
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
              placeholder="Blog Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputCls}
            />
            <input
              required
              placeholder="Blog Type (e.g. AI Strategy, Engineering) *"
              value={form.blog_type}
              onChange={(e) => setForm({ ...form, blog_type: e.target.value })}
              className={inputCls}
            />
            <input
              required
              placeholder="Read Time (e.g. 5 min) *"
              value={form.read_time}
              onChange={(e) => setForm({ ...form, read_time: e.target.value })}
              className={inputCls}
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Short Description *"
            value={form.short_description}
            onChange={(e) =>
              setForm({ ...form, short_description: e.target.value })
            }
            className={inputCls}
          />

          <div>
            <p className="mb-2 text-xs font-semibold text-muted">
              Blog Content *
            </p>
            <QuillEditor
              value={form.content}
              onChange={(html) => setForm({ ...form, content: html })}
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
            Active (visible on website)
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Blog" : "Create Blog"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
          No blogs yet. Click &ldquo;+ Add Blog&rdquo; to create one.
        </p>
      ) : (
        <div className="space-y-3">
          {blogs.map((blog) => {
            const active = Boolean(blog.is_active);
            return (
              <div
                key={blog.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase text-accent">
                      {blog.blog_type}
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
                      {blog.read_time} read
                    </span>
                  </div>
                  <h4 className="mt-1 text-lg font-bold">{blog.title}</h4>
                  <p className="line-clamp-1 text-xs text-muted">
                    {blog.short_description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(blog)}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:border-gold"
                  >
                    {active ? "Set Inactive" : "Set Active"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(blog)}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:border-gold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(blog.id)}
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
