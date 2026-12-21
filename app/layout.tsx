import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import UserProvider from "@/app/provider/UserProvider";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cre8-iota.vercel.app";
const description =
  "Post a project and find the people to build it with. Browse open projects by skill and work type, and apply in a minute.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Cre8Team — find people to build with", template: "%s · Cre8Team" },
  description,
  applicationName: "Cre8Team",
  openGraph: {
    type: "website",
    siteName: "Cre8Team",
    title: "Cre8Team — find people to build with",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cre8Team — find people to build with",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <UserProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </UserProvider>
        <Toaster
          position="bottom-center"
          toastOptions={{
            className: "!rounded-control !bg-ink !text-white !text-sm !shadow-pop",
            success: { iconTheme: { primary: "#D6EF6C", secondary: "#171614" } },
          }}
        />
      </body>
    </html>
  );
}
