import axiosInstance from "@/src/lib/axios";
import type { GalleryItem } from "@/src/types/gallery";

export const galleryService = {
    async listGallery(): Promise<GalleryItem[]> {
        const response = await axiosInstance.get("/gallery");
        return response.data.data;
    },

    async getGalleryById(id: number): Promise<GalleryItem> {
        const response = await axiosInstance.get(`/gallery/${id}`);
        return response.data.data;
    },

    async createGallery(formData: FormData): Promise<GalleryItem> {
        const response = await axiosInstance.post("/gallery", formData);
        return response.data.data;
    },

    async updateGallery(
        id: number,
        formData: FormData
    ): Promise<GalleryItem> {
        const response = await axiosInstance.put(`/gallery/${id}`, formData);
        return response.data.data;
    },

    async deleteGallery(id: number): Promise<void> {
        await axiosInstance.delete(`/gallery/${id}`);
    },
};