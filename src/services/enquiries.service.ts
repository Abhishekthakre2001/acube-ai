import axiosInstance from "@/src/lib/axios";

export type EnquiryStatus = "New" | "Contacted" | "Closed";

export interface EnquiryRecord {
  id: number;
  service: string;
  name: string;
  email: string;
  contact: string;
  city: string;
  requirement: string;
  status: EnquiryStatus;
  created_at: string;
}

export interface CreateEnquiryPayload {
  service: string;
  name: string;
  email: string;
  contact: string;
  city: string;
  requirement: string;
}

export const enquiriesService = {
  createEnquiry: async (
    payload: CreateEnquiryPayload
  ): Promise<EnquiryRecord> => {
    const res = await axiosInstance.post<{ data: EnquiryRecord }>(
      "/enquiries",
      payload
    );
    return res.data.data;
  },

  listEnquiries: async (): Promise<EnquiryRecord[]> => {
    const res = await axiosInstance.get<{ data: EnquiryRecord[] }>(
      "/enquiries"
    );
    return res.data.data || [];
  },

  updateEnquiryStatus: async (
    id: number,
    status: EnquiryStatus
  ): Promise<EnquiryRecord> => {
    const res = await axiosInstance.patch<{ data: EnquiryRecord }>(
      `/enquiries/${id}/status`,
      { status }
    );
    return res.data.data;
  },

  deleteEnquiry: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/enquiries/${id}`);
  },
};
