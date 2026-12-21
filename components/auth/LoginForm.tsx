"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/utils/firebase";
import Button from "@/components/ui/Button";
import Field, { Input } from "@/components/ui/Field";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";

interface Values {
  email: string;
  password: string;
}

const LoginForm = () => {
  const next = useSearchParams().get("next");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ mode: "onTouched", defaultValues: { email: "", password: "" } });

  const onSubmit = async ({ email, password }: Values) => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      toast.success("Welcome back");
    } catch {
      toast.error("Incorrect email or password");
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle={
        <>
          New to Cre8Team?{" "}
          <Link
            href={next ? `/signup?next=${encodeURIComponent(next)}` : "/signup"}
            className="font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-1">
        <Field id="login-email" label="Email" error={errors.email?.message}>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby="login-email-desc"
            {...register("email", {
              required: "Enter your email",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "That doesn't look like an email address" },
            })}
          />
        </Field>
        <Field id="login-password" label="Password" error={errors.password?.message}>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby="login-password-desc"
            {...register("password", { required: "Enter your password" })}
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthShell>
  );
};

export default LoginForm;
