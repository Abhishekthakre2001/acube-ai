import axiosInstance from "@/src/lib/axios";
import type {
  ApplicationStatus,
  ApplyJobPayload,
  CreateJobPayload,
  JobApplicationRecord,
  JobRecord,
} from "@/src/types/jobs";

export const jobsService = {
  listJobs: async (): Promise<JobRecord[]> => {
    const res = await axiosInstance.get<{ data: JobRecord[] }>("/jobs");
    return res.data.data || [];
  },

  createJob: async (payload: CreateJobPayload): Promise<JobRecord> => {
    const res = await axiosInstance.post<{ data: JobRecord }>("/jobs", payload);
    return res.data.data;
  },

  updateJob: async (
    id: number,
    payload: Partial<CreateJobPayload>
  ): Promise<JobRecord> => {
    const res = await axiosInstance.put<{ data: JobRecord }>(
      `/jobs/${id}`,
      payload
    );
    return res.data.data;
  },

  toggleJobStatus: async (
    id: number,
    is_active: boolean
  ): Promise<JobRecord> => {
    const res = await axiosInstance.patch<{ data: JobRecord }>(
      `/jobs/${id}/status`,
      { is_active }
    );
    return res.data.data;
  },

  deleteJob: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/jobs/${id}`);
  },

  applyToJob: async (
    jobId: number,
    payload: ApplyJobPayload | FormData
  ): Promise<JobApplicationRecord> => {
    const res = await axiosInstance.post<{ data: JobApplicationRecord }>(
      `/jobs/${jobId}/apply`,
      payload
    );
    return res.data.data;
  },

  listApplications: async (): Promise<JobApplicationRecord[]> => {
    const res = await axiosInstance.get<{ data: JobApplicationRecord[] }>(
      "/jobs/applications/all"
    );
    return res.data.data || [];
  },

  updateApplicationStatus: async (
    id: number,
    status: ApplicationStatus
  ): Promise<JobApplicationRecord> => {
    const res = await axiosInstance.patch<{ data: JobApplicationRecord }>(
      `/jobs/applications/${id}/status`,
      { status }
    );
    return res.data.data;
  },

  deleteApplication: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/jobs/applications/${id}`);
  },
};
