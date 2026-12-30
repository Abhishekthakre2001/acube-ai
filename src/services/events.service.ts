import axiosInstance from "@/src/lib/axios";
import type { EventRecord } from "@/src/types/events";

export const eventsService = {
  listEvents: async (): Promise<EventRecord[]> => {
    const res = await axiosInstance.get<{ data: EventRecord[] }>("/events");
    return res.data.data || [];
  },

  createEvent: async (payload: FormData): Promise<EventRecord> => {
    const res = await axiosInstance.post<{ data: EventRecord }>(
      "/events",
      payload
    );
    return res.data.data;
  },

  updateEvent: async (id: number, payload: FormData): Promise<EventRecord> => {
    const res = await axiosInstance.put<{ data: EventRecord }>(
      `/events/${id}`,
      payload
    );
    return res.data.data;
  },

  deleteEvent: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/events/${id}`);
  },
};
