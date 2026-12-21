"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-hot-toast";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/utils/firebase";
import Button from "@/components/ui/Button";
import Field, { Input } from "@/components/ui/Field";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";

interface Values {
  name: string;
  email: string;
  password: string;
}

const signupErrorMessage = (error: unknown) => {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "An account with this email already exists. Try logging in.";
      case "auth/invalid-email":
        return "That doesn't look like an email address";
      case "auth/weak-password":
        return "Choose a password with at least 6 characters";
    }
  }
  return "Signup failed, please try again";
};

const SignupForm = () => {
  const next = useSearchParams().get("next");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ mode: "onTouched", defaultValues: { name: "", email: "", password: "" } });

  const password = useWatch({ control, name: "password" });

  // AuthShell redirects once the auth listener reports the new user.
  const onSubmit = async (values: Values) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, values.email.trim(), values.password);
      const name = values.name.trim();
      await Promise.all([
        updateProfile(user, { displayName: name }),
        setDoc(doc(db, "users", user.uid), { name, applied: [] }),
      ]);
      toast.success("Account created");
    } catch (error) {
      console.error(error);
      toast.error(signupErrorMessage(error));
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle={
        <>
          Already have one?{" "}
          <Link
            href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
            className="font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-1">
        <Field id="signup-name" label="Full name" error={errors.name?.message}>
          <Input
            id="signup-name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby="signup-name-desc"
            {...register("name", {
              validate: (v) => v.trim().length > 1 || "Enter your name",
              maxLength: { value: 80, message: "Keep it under 80 characters" },
            })}
          />
        </Field>
        <Field id="signup-email" label="Email" error={errors.email?.message}>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby="signup-email-desc"
            {...register("email", {
              required: "Enter your email",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "That doesn't look like an email address" },
            })}
          />
        </Field>
        <Field
          id="signup-password"
          label="Password"
          hint={password.length >= 6 ? "Looks good" : "At least 6 characters"}
          error={errors.password?.message}
        >
          <PasswordInput
            id="signup-password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            aria-describedby="signup-password-desc"
            {...register("password", {
              required: "Choose a password",
              minLength: { value: 6, message: "Use at least 6 characters" },
            })}
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthShell>
  );
};

export default SignupForm;
