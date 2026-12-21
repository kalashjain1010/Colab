import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import NewProjectForm from "./NewProjectForm";

export const metadata: Metadata = {
  title: "Post a project",
  description: "Describe what you're building and who you need. Free, and takes about two minutes.",
};

const NewProjectPage = () => (
  <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-10">
    <Link
      href="/Projects"
      className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-ink"
    >
      <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
      All projects
    </Link>
    <h1 className="mt-6 text-display-lg font-bold">Post a project</h1>
    <p className="mt-2 max-w-xl text-ink-muted">
      Tell people what you&apos;re building and who you need. Clear skills and a work type help the right people find you.
    </p>
    <NewProjectForm />
  </div>
);

export default NewProjectPage;
