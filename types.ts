export type WorkType = "remote" | "hybrid" | "onsite";

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string;
  applicants: string[];
  skills: string[];
  role: string | null;
  work_type: WorkType | null;
  /** ISO string; Firestore Timestamps are converted so the object can cross the server/client boundary. */
  created_at: string | null;
}

export type ApplicantStatus = "pending" | "accepted";

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone_number: string;
  linkedin: string;
  status: ApplicantStatus;
}

export interface UserDetails {
  id: string;
  name: string;
  email?: string;
  applied?: string[] | null;
}
