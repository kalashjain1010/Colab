import Link from "next/link";
import { LuGithub } from "react-icons/lu";

const SiteFooter = () => (
  <footer className="mt-24 border-t border-line">
    <div className="mx-auto flex max-w-page flex-col gap-6 px-4 py-10 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <p className="font-display text-base font-semibold text-ink">Cre8Team</p>
        <p className="mt-1">
          Built by{" "}
          <a href="https://github.com/kalashjain1010" className="underline decoration-line-strong underline-offset-4 hover:text-ink">
            Kalash Jain
          </a>{" "}
          with an international team.
        </p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/Projects" className="hover:text-ink">Browse projects</Link>
        <Link href="/Projects/new" className="hover:text-ink">Post a project</Link>
        <a href="https://github.com/kalashjain1010/Colab" className="inline-flex items-center gap-1.5 hover:text-ink">
          <LuGithub className="h-4 w-4" aria-hidden="true" />
          Source
        </a>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;
