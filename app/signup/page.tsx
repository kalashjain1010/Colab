import type { Metadata } from "next";
import { Suspense } from "react";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = { title: "Sign up" };

const Signup = () => (
  <Suspense>
    <SignupForm />
  </Suspense>
);

export default Signup;
