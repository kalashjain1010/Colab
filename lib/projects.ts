import { Project, WorkType } from "@/types";
import { DocumentData, Timestamp } from "firebase/firestore";

export const WORK_TYPES: { value: WorkType; label: string }[] = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
];

export const workTypeLabel = (value: WorkType | null) =>
  WORK_TYPES.find((w) => w.value === value)?.label ?? null;

export const MAX_SKILLS = 8;

export const SUGGESTED_SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Figma",
  "UI/UX",
  "React Native",
  "Marketing",
];

const isWorkType = (v: unknown): v is WorkType => WORK_TYPES.some((w) => w.value === v);

/** Normalises a Firestore project doc, including legacy docs without skills/role/work_type. */
export const toProject = (id: string, data: DocumentData): Project => {
  const created = data.created_at;
  return {
    id,
    user_id: String(data.user_id ?? ""),
    title: String(data.title ?? "Untitled project"),
    description: String(data.description ?? ""),
    applicants: Array.isArray(data.applicants) ? data.applicants : [],
    skills: Array.isArray(data.skills) ? data.skills.map(String) : [],
    role: typeof data.role === "string" && data.role.trim() ? data.role : null,
    work_type: isWorkType(data.work_type) ? data.work_type : null,
    created_at: created instanceof Timestamp ? created.toDate().toISOString() : null,
  };
};

export const excerpt = (text: string, max = 160) => {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1).trimEnd()}…` : flat;
};
