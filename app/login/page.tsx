import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

const Login = () => (
  <Suspense>
    <LoginForm />
  </Suspense>
);

export default Login;
