import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { LuArrowLeft, LuCalendar, LuMapPin, LuUsers } from "react-icons/lu";
import getProjectWithId from "@/actions/getProjectWithId";
import getUserWithId from "@/actions/getUserWithId";
import Badge from "@/components/ui/Badge";
import ProjectActions from "./ProjectActions";
import { excerpt, workTypeLabel } from "@/lib/projects";
import { fullDate, initials, plural, timeAgo } from "@/lib/format";

export const revalidate = 0;

const loadProject = cache(getProjectWithId);

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await loadProject((await params).id).catch(() => null);
  if (!project) return { title: "Project not found" };
  const description = excerpt(
    [project.role && `Looking for: ${project.role}.`, project.description].filter(Boolean).join(" "),
    180
  );
  return {
    title: project.title,
    description,
    alternates: { canonical: `/Projects/${project.id}` },
    openGraph: { type: "article", title: project.title, description, url: `/Projects/${project.id}` },
    twitter: { card: "summary_large_image", title: project.title, description },
  };
}

const ProjectPage = async ({ params }: Props) => {
  const project = await loadProject((await params).id);
  if (!project) notFound();

  const poster = await getUserWithId(project.user_id).catch(() => null);
  const posterName = poster?.name ?? "A Cre8Team member";
  const work = workTypeLabel(project.work_type);
  const posted = timeAgo(project.created_at);

  return (
    <div className="mx-auto max-w-page px-4 pt-8 sm:px-6 sm:pt-10">
      <Link
        href="/Projects"
        className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-ink"
      >
        <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <header className="lg:col-start-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {work && (
              <Badge tone="brand" icon={<LuMapPin className="h-3 w-3" aria-hidden="true" />}>
                {work}
              </Badge>
            )}
            {project.role && <Badge>{project.role}</Badge>}
          </div>
          <h1 className="mt-4 text-display-lg font-bold">{project.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800" aria-hidden="true">
                {initials(poster?.name)}
              </span>
              Posted by <span className="font-medium text-ink">{posterName}</span>
            </span>
            {posted && (
              <span className="inline-flex items-center gap-1.5">
                <LuCalendar className="h-4 w-4" aria-hidden="true" />
                <time dateTime={project.created_at ?? undefined} title={fullDate(project.created_at) ?? undefined} suppressHydrationWarning>
                  {posted}
                </time>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <LuUsers className="h-4 w-4" aria-hidden="true" />
              {plural(project.applicants.length, "applicant")}
            </span>
          </div>
        </header>

        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <ProjectActions project={project} />
          </div>
        </aside>

        <div className="min-w-0 lg:col-start-1">
          {project.skills.length > 0 && (
            <section aria-labelledby="skills-heading" className="mb-8">
              <h2 id="skills-heading" className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Skills
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <li key={skill}>
                    <Link
                      href={`/Projects?skills=${encodeURIComponent(skill)}`}
                      className="inline-flex h-8 items-center rounded-full bg-surface px-3 text-sm font-medium text-ink ring-1 ring-inset ring-line-strong transition-colors hover:ring-ink/40"
                    >
                      {skill}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              About the project
            </h2>
            <div className="mt-3 max-w-prose whitespace-pre-line break-words text-[17px] leading-[1.7] text-ink/90">
              {project.description || "No description provided."}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
