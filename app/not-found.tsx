import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export const metadata = { title: "Not found" };

const NotFound = () => (
  <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
    <p className="font-display text-7xl font-bold text-brand-600">404</p>
    <h1 className="mt-4 text-display-md font-bold">We couldn&apos;t find that page</h1>
    <p className="mt-2 text-ink-muted">The project may have been removed, or the link is mistyped.</p>
    <div className="mt-8 flex gap-3">
      <Link href="/Projects" className={buttonClasses()}>
        Browse projects
      </Link>
      <Link href="/" className={buttonClasses({ variant: "secondary" })}>
        Go home
      </Link>
    </div>
  </div>
);

export default NotFound;
