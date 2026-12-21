"use client";

import Input from "./Input";
import AuthModal from "./AuthModal";
import FieldError from "./FieldError";
import { useForm, FieldValues, SubmitHandler, FieldError as RHFFieldError } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, db } from "@/utils/firebase";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { doc, setDoc } from "firebase/firestore";
import Link from "next/link";

const signupErrorMessage = (error: unknown) => {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "An account with this email already exists";
      case "auth/invalid-email":
        return "Enter a valid email";
      case "auth/weak-password":
        return "Password must be at least 6 characters";
    }
  }
  return "Signup failed, please try again";
};

const SignupComponent = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  // On success the auth listener sets the user and AuthModal redirects to /Projects.
  const onSubmit: SubmitHandler<FieldValues> = async (values) => {
    setIsLoading(true);
    try {
      const response = await createUserWithEmailAndPassword(auth, values.email, values.password);
      await setDoc(doc(db, "users", response.user.uid), {
        name: values.name,
        email: values.email,
        applied: [],
      });
      toast.success("Signup completed");
    } catch (error) {
      console.error(error);
      toast.error(signupErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const body = (
    <>
      <div className="w-full mb-3">
        <label htmlFor="signup-name" className="text-sm text-neutral-800">Name</label>
        <Input
          id="signup-name"
          type="text"
          autoComplete="name"
          placeholder="Enter name"
          disabled={isLoading}
          aria-invalid={!!errors.name}
          aria-describedby="signup-name-error"
          {...register("name", { required: "Name is required" })}
        />
        <FieldError id="signup-name-error" error={errors.name as RHFFieldError | undefined} />
      </div>
      <div className="w-full mb-3">
        <label htmlFor="signup-email" className="text-sm text-neutral-800">Email Address</label>
        <Input
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="Enter email address"
          disabled={isLoading}
          aria-invalid={!!errors.email}
          aria-describedby="signup-email-error"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
        />
        <FieldError id="signup-email-error" error={errors.email as RHFFieldError | undefined} />
      </div>
      <div className="w-full mb-3">
        <label htmlFor="signup-password" className="text-sm text-neutral-800">Password</label>
        <Input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter password (min. 6 characters)"
          disabled={isLoading}
          aria-invalid={!!errors.password}
          aria-describedby="signup-password-error"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" },
          })}
        />
        <FieldError id="signup-password-error" error={errors.password as RHFFieldError | undefined} />
      </div>
      <p className="text-sm text-neutral-600 mb-2">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-700 underline">Log in</Link>
      </p>
    </>
  );
  return (
    <AuthModal
      heading="Signup"
      onSubmit={onSubmit}
      imageSrc="/images/Allura UI Windows.svg"
      handleSubmit={handleSubmit}
      isLoading={isLoading}
    >
      {body}
    </AuthModal>
  );
};
export default SignupComponent;
