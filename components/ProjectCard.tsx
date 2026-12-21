import Link from "next/link";
import { LuArrowUpRight, LuMapPin, LuUsers } from "react-icons/lu";
import { Project } from "@/types";
import Badge from "@/components/ui/Badge";
import { excerpt, workTypeLabel } from "@/lib/projects";
import { isRecent, plural, timeAgo } from "@/lib/format";

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  /** Highlights skills that match the active filter. */
  activeSkills?: string[];
}

const MAX_VISIBLE_SKILLS = 4;

const ProjectCard = ({ project, compact, activeSkills = [] }: ProjectCardProps) => {
  const work = workTypeLabel(project.work_type);
  const posted = timeAgo(project.created_at);
  const extraSkills = project.skills.length - MAX_VISIBLE_SKILLS;

  return (
    <article className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-card transition-[box-shadow,border-color,transform] duration-200 hover:border-line-strong hover:shadow-card-hover motion-safe:hover:-translate-y-0.5 sm:p-6">
      <div className="flex flex-wrap items-center gap-1.5">
        {isRecent(project.created_at) && <Badge tone="lime">New</Badge>}
        {work && (
          <Badge tone="brand" icon={<LuMapPin className="h-3 w-3" aria-hidden="true" />}>
            {work}
          </Badge>
        )}
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
        <Link
          href={`/Projects/${project.id}`}
          className="rounded-sm after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-brand-600"
        >
          {project.title}
        </Link>
      </h3>
      {project.role && <p className="mt-1 text-sm font-medium text-ink-muted">Looking for: {project.role}</p>}

      {!compact && project.description && (
        <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-ink-muted">{excerpt(project.description, 220)}</p>
      )}

      {project.skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
          {project.skills.slice(0, MAX_VISIBLE_SKILLS).map((skill) => (
            <li key={skill}>
              <Badge
                className={
                  activeSkills.some((s) => s.toLowerCase() === skill.toLowerCase())
                    ? "bg-ink text-white ring-ink"
                    : "bg-paper ring-line-strong"
                }
              >
                {skill}
              </Badge>
            </li>
          ))}
          {extraSkills > 0 && (
            <li>
              <Badge className="bg-transparent ring-transparent">+{extraSkills} more</Badge>
            </li>
          )}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px] text-ink-subtle">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {posted && (
            <time dateTime={project.created_at ?? undefined} suppressHydrationWarning>
              Posted {posted}
            </time>
          )}
          <span className="inline-flex items-center gap-1">
            <LuUsers className="h-3.5 w-3.5" aria-hidden="true" />
            {plural(project.applicants.length, "applicant")}
          </span>
        </span>
        <LuArrowUpRight
          className="h-5 w-5 shrink-0 text-ink-subtle transition-transform group-hover:text-brand-600 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </article>
  );
};

export default ProjectCard;
