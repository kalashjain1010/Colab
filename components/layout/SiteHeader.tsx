"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useContext, useState } from "react";
import { LuLogOut, LuMenu, LuPlus, LuX } from "react-icons/lu";
import { twMerge } from "tailwind-merge";
import { userContext } from "@/app/hooks/useUser";
import { auth } from "@/utils/firebase";
import Button, { buttonClasses } from "@/components/ui/Button";
import { initials } from "@/lib/format";

const NAV = [
  { href: "/Projects", label: "Browse projects", match: (p: string) => p === "/Projects" || (p.startsWith("/Projects/") && p !== "/Projects/new") },
  { href: "/Dashboard", label: "Dashboard", match: (p: string) => p.startsWith("/Dashboard") || p.startsWith("/applicants") },
];

const SiteHeader = () => {
  const pathname = usePathname();
  const router = useRouter();
  const context = useContext(userContext);
  const user = context?.user;
  const loading = context?.loading ?? true;
  // the menu belongs to the page it was opened on, so navigating closes it
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  const logout = async () => {
    await auth.signOut();
    router.push("/");
    router.refresh();
  };

  const navLink = (item: (typeof NAV)[number], mobile = false) => {
    const active = item.match(pathname);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={twMerge(
          "rounded-control text-sm font-medium transition-colors",
          mobile ? "block px-3 py-3 text-base" : "px-3 py-2",
          active ? "text-ink" : "text-ink-muted hover:text-ink",
          active && "bg-ink/[0.05]"
        )}
      >
        {item.label}
      </Link>
    );
  };

  const name = user?.displayName || user?.email || "";

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="mx-auto flex h-16 max-w-page items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Cre8Team home" className="shrink-0 rounded-md">
          <Image src="/images/Logo.svg" width={128} height={36} alt="Cre8Team" priority className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 md:flex">
          {NAV.map((item) => navLink(item))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          {loading ? (
            <div className="h-9 w-44 rounded-control bg-ink/[0.06] motion-safe:animate-pulse" aria-hidden="true" />
          ) : user ? (
            <>
              <Link href="/Projects/new" className={buttonClasses({ size: "sm" })}>
                <LuPlus className="h-4 w-4" aria-hidden="true" />
                Post a project
              </Link>
              <span
                title={name}
                className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-lime-300 text-xs font-semibold text-ink"
                aria-label={`Signed in as ${name}`}
                role="img"
              >
                {initials(user.displayName || user.email?.split("@")[0])}
              </span>
              <Button variant="ghost" size="sm" onClick={logout} aria-label="Log out">
                <LuLogOut className="h-4 w-4" aria-hidden="true" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className={buttonClasses({ variant: "ghost", size: "sm" })}>
                Log in
              </Link>
              <Link href="/signup" className={buttonClasses({ size: "sm" })}>
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="ml-auto grid h-10 w-10 place-items-center rounded-control text-ink hover:bg-ink/5 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
        >
          {menuOpen ? <LuX className="h-5 w-5" aria-hidden="true" /> : <LuMenu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-4 pb-5 pt-2 motion-safe:animate-fade-in md:hidden">
          <nav aria-label="Mobile" className="grid gap-1">
            {NAV.map((item) => navLink(item, true))}
          </nav>
          <div className="mt-4 grid gap-2">
            {user ? (
              <>
                <Link href="/Projects/new" className={buttonClasses({ size: "lg" })}>
                  <LuPlus className="h-4 w-4" aria-hidden="true" />
                  Post a project
                </Link>
                <Button variant="secondary" size="lg" onClick={logout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link href="/signup" className={buttonClasses({ size: "lg" })}>
                  Sign up
                </Link>
                <Link href="/login" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
