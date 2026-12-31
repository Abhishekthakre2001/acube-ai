
import axiosInstance from "@/src/lib/axios";
import type { EventRecord } from "@/src/types/events";

export const eventsService = {
  async listEvents(): Promise<EventRecord[]> {
    const response = await axiosInstance.get("/events");
    return response.data.data;
  },

  async createEvent(formData: FormData): Promise<EventRecord> {
    const response = await axiosInstance.post("/events", formData);
    return response.data.data;
  },

  async updateEvent(
    id: number,
    formData: FormData
  ): Promise<EventRecord> {
    const response = await axiosInstance.put(`/events/${id}`, formData);
    return response.data.data;
  },

  async deleteEvent(id: number): Promise<void> {
    await axiosInstance.delete(`/events/${id}`);
  },

  async getEventById(id: number): Promise<EventRecord> {
    const response = await axiosInstance.get(`/events/${id}`);
    return response.data.data;
},
};
