"use client";

import Input from "./Input";
import AuthModal from "./AuthModal";
import FieldError from "./FieldError";
import { useForm, FieldValues, SubmitHandler, FieldError as RHFFieldError } from "react-hook-form";
import { useState } from "react";
import { auth } from "@/utils/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { toast } from "react-hot-toast";
import Link from "next/link";

const LoginComponent = () => {
  const [loading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast.success("Logged in");
    } catch (error) {
      toast.error("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  const body = (
    <>
      <div className="w-full mb-3">
        <label htmlFor="login-email" className="text-sm text-neutral-800">Email Address</label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="Enter email address"
          disabled={loading}
          aria-invalid={!!errors.email}
          aria-describedby="login-email-error"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
        />
        <FieldError id="login-email-error" error={errors.email as RHFFieldError | undefined} />
      </div>
      <div className="w-full mb-3">
        <label htmlFor="login-password" className="text-sm text-neutral-800">Password</label>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter password"
          disabled={loading}
          aria-invalid={!!errors.password}
          aria-describedby="login-password-error"
          {...register("password", { required: "Password is required" })}
        />
        <FieldError id="login-password-error" error={errors.password as RHFFieldError | undefined} />
      </div>
      <p className="text-sm text-neutral-600 mb-2">
        No account?{" "}
        <Link href="/signup" className="text-blue-700 underline">Sign up</Link>
      </p>
    </>
  );
  return (
    <AuthModal
      heading="Login"
      onSubmit={onSubmit}
      imageSrc="/images/frame.svg"
      handleSubmit={handleSubmit}
      isLoading={loading}
    >
      {body}
    </AuthModal>
  );
};
export default LoginComponent;
