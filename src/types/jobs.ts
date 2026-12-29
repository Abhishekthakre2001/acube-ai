export type JobType = "Full Time" | "Part Time" | "Internship";

export interface JobRecord {
  id: number;
  team: string;
  title: string;
  exp: string;
  type: JobType;
  place: string;
  tags: string;
  overview: string;
  responsibilities: string;
  required_skills: string;
  good_to_have?: string;
  what_you_learn?: string;
  is_active: number | boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CreateJobPayload {
  team: string;
  title: string;
  exp: string;
  type: JobType;
  place: string;
  tags?: string;
  overview: string;
  responsibilities: string;
  required_skills: string;
  good_to_have?: string;
  what_you_learn?: string;
  is_active?: boolean;
}

export interface ApplyJobPayload {
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  experience?: string;
  resume_url?: string;
  cover_note?: string;
}

export type ApplicationStatus = "New" | "Shortlisted" | "Rejected";

export interface JobApplicationRecord {
  id: number;
  job_id: number;
  job_title: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  experience?: string;
  resume_url?: string;
  cover_note?: string;
  status: ApplicationStatus;
  created_at: string;
}
