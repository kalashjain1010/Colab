import "./globals.css";
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import UserProvider from '@/app/provider/UserProvider'

export const metadata: Metadata = {
  title: "Cre8Team",
  description: "Post projects, find collaborators, and apply to work with teams.",
};

const font = Figtree({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={font.className}>
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  );
}
