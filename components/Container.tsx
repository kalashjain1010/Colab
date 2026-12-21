"use client";

import React, { useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import NavItems from "./NavItems";
import Button from "./Button";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";
import { userContext } from "@/app/hooks/useUser";
import { auth } from "@/utils/firebase";
import { Toaster } from "react-hot-toast";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}
const Container: React.FC<ContainerProps> = ({ children, className }) => {
  const router = useRouter();
  const context = useContext(userContext);
  const user = context?.user;

  const Logout = async () => {
    await auth.signOut();
    router.refresh();
    router.push("/");
  };
  return (
    <>
      <Toaster />
      <header
        className={twMerge(
          "flex flex-col md:flex-row items-center justify-between h-min-[136px] min-w-full py-6 px-10 bg-blue-100 gap-y-3",
          className
        )}
      >
        <nav aria-label="Main" className="flex-1 flex items-center gap-x-5 flex-col md:flex-row gap-y-3">
          <Link href="/" aria-label="Cre8Team home">
            <Image
              src="/images/Logo.svg"
              width={180}
              height={180}
              alt="Cre8Team logo"
            />
          </Link>
          <div className="flex flex-row">
            <NavItems label="Projects" href="/Projects" />
            <NavItems
              label="Dashboard"
              href={user ? `/Dashboard/${user.uid}` : "/login"}
            />
          </div>
        </nav>

        {user ? (
          <div className="flex flex-col md:flex-row gap-x-5">
            <Button className="border-blue-700 text-blue-700" onClick={Logout}>
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex gap-x-5">
            <Button
              className="border-blue-700 text-blue-700"
              onClick={() => router.push("/login")}
            >
              Login
            </Button>
            <Button
              className="text-white bg-blue-700"
              onClick={() => router.push("/signup")}
            >
              Sign Up
            </Button>
          </div>
        )}
      </header>
      <main>{children}</main>
    </>
  );
};
export default Container;
