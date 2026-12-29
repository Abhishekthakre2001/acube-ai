import axiosInstance from "@/src/lib/axios";
import type { BlogRecord, CreateBlogPayload } from "@/src/types/blogs";

export const blogsService = {
  listBlogs: async (activeOnly = false): Promise<BlogRecord[]> => {
    const res = await axiosInstance.get<{ data: BlogRecord[] }>(
      `/blogs${activeOnly ? "?activeOnly=true" : ""}`
    );
    return res.data.data || [];
  },

  getBySlug: async (slug: string): Promise<BlogRecord | null> => {
    const res = await axiosInstance.get<{ data: BlogRecord }>(
      `/blogs/slug/${encodeURIComponent(slug)}`
    );
    return res.data.data || null;
  },

  createBlog: async (payload: CreateBlogPayload): Promise<BlogRecord> => {
    const res = await axiosInstance.post<{ data: BlogRecord }>("/blogs", payload);
    return res.data.data;
  },

  updateBlog: async (
    id: number,
    payload: Partial<CreateBlogPayload>
  ): Promise<BlogRecord> => {
    const res = await axiosInstance.put<{ data: BlogRecord }>(
      `/blogs/${id}`,
      payload
    );
    return res.data.data;
  },

  toggleBlogStatus: async (
    id: number,
    is_active: boolean
  ): Promise<BlogRecord> => {
    const res = await axiosInstance.patch<{ data: BlogRecord }>(
      `/blogs/${id}/status`,
      { is_active }
    );
    return res.data.data;
  },

  deleteBlog: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/blogs/${id}`);
  },
};
