import Link from "next/link";
import { LuArrowRight, LuFileText, LuSearch, LuSend } from "react-icons/lu";
import getProjects from "@/actions/getProjects";
import ProjectCard from "@/components/ProjectCard";
import { buttonClasses } from "@/components/ui/Button";
import { Project } from "@/types";

export const revalidate = 60;

const STEPS = [
  {
    icon: LuFileText,
    title: "Post what you need",
    body: "Describe the project, the role, the skills, and whether it's remote. Takes about two minutes.",
  },
  {
    icon: LuSearch,
    title: "Get found by the right people",
    body: "Builders filter open projects by skill and work type, so your post reaches people who fit.",
  },
  {
    icon: LuSend,
    title: "Review and reach out",
    body: "See every applicant in one place, mark who you're interested in, and get their contact details.",
  },
];

const loadLatest = async (): Promise<Project[]> => {
  try {
    return await getProjects(3);
  } catch (error) {
    console.error(error);
    return [];
  }
};

export default async function Home() {
  const latest = await loadLatest();

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(theme(colors.ink/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div className="relative mx-auto grid max-w-page gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-24">
          <div className="motion-safe:animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-ink-muted shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              For side projects, nonprofits and early-stage teams
            </p>
            <h1 className="mt-6 text-display-xl font-bold text-ink">
              Post a project.{" "}
              <span className="block">
                Find the <span className="marker">people</span> to build it with.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              Cre8Team connects people who have work to do with people who want to do it. List what you need, browse open
              projects by skill, and apply in a minute.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/Projects" className={buttonClasses({ size: "lg" })}>
                Browse open projects
                <LuArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/Projects/new" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                Post a project
              </Link>
            </div>
          </div>

          <div className="relative motion-safe:animate-fade-up [animation-delay:120ms]">
            {latest.length > 0 ? (
              <div className="relative">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Latest on the board
                </p>
                <ul className="grid gap-3">
                  {latest.map((project, i) => (
                    <li key={project.id} className={i === 1 ? "lg:translate-x-6" : i === 2 ? "lg:translate-x-12" : undefined}>
                      <ProjectCard project={project} compact />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-card border border-line bg-surface p-8 shadow-card">
                <p className="font-display text-display-md font-semibold">Be the first to post.</p>
                <p className="mt-2 text-ink-muted">The board is empty right now. Share what you&apos;re building and who you need.</p>
                <Link href="/Projects/new" className={buttonClasses({ variant: "accent", className: "mt-6" })}>
                  Post a project
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mx-auto max-w-page px-4 sm:px-6">
        <div className="rounded-card border border-line bg-surface px-6 py-12 shadow-card sm:px-10">
          <h2 id="how-heading" className="text-display-md font-semibold">
            How it works
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-control bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-ink-subtle">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-page px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-ink px-6 py-10 text-white sm:px-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-display-md font-semibold">Have something to build?</h2>
            <p className="mt-2 max-w-lg text-white/70">
              Post it for free. You&apos;ll see who applies, what they&apos;ve worked on, and how to reach them.
            </p>
          </div>
          <Link href="/Projects/new" className={buttonClasses({ variant: "accent", size: "lg", className: "shrink-0" })}>
            Post a project
            <LuArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
