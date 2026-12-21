"use client";

import { Project } from "@/types";
import React, { useContext, useState } from "react";
import Container from "./Container";
import Button from "./Button";
import { userContext } from "@/app/hooks/useUser";
import { useRouter } from "next/navigation";
import useApplyProject from "@/app/hooks/useApplyProject";
import CreateProjectModal from "./CreateProjectModal";
import Input from "./Input";
import FieldError from "./FieldError";
import { FieldError as RHFFieldError, FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { arrayUnion, doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { toast } from "react-hot-toast";

interface ProjectProps {
  project: Project | null;
  posterName: string | null;
}

const Project: React.FC<ProjectProps> = ({ project, posterName }) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const context = useContext(userContext);
  const user = context?.user;
  const { onOpen, isOpen, onClose } = useApplyProject();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
      email: "",
      phone_number: "",
      linkedin: "",
    },
  });

  const onClick = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    onOpen();
  };

  const onChange = (open: boolean) => {
    if (open) {
      onOpen();
    } else {
      onClose();
    }
  };

  const onSubmitHandler: SubmitHandler<FieldValues> = async (values) => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!project) {
      return;
    }

    setIsLoading(true);
    try {
      await setDoc(doc(db, "projects", project.id, "applicants", user.uid), {
        name: values.name,
        email: values.email,
        phone_number: values.phone_number,
        linkedin: values.linkedin,
        status: "pending",
      });

      await updateDoc(doc(db, "projects", project.id), {
        applicants: arrayUnion(user.uid),
      });

      await updateDoc(doc(db, "users", user.uid), {
        applied: arrayUnion(project.id),
      });

      toast.success("Application sent");
      reset();
      onClose();
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Could not submit application, please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  if (!project) {
    return (
      <Container>
        <div className="flex items-center justify-center min-h-[60vh] text-neutral-500">
          Project not found
        </div>
      </Container>
    );
  }

  const alreadyApplied = !!user && (project.applicants ?? []).includes(user.uid);
  const err = (name: string) => errors[name] as RHFFieldError | undefined;

  return (
    <>
      <Container>
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="flex w-[80vw] md:w-[60vw] lg:w-[50vw] m-auto bg-blue-200 rounded-lg px-6 py-3">
            <div className="h-full w-35 pr-4 text-center">
              Posted By: <br />
              <span className="font-semibold">{posterName ?? "Unknown"}</span>
            </div>
            <div className="flex-1">
              <div className="flex flex-col gap-y-4">
                <h1 className="text-xl font-semibold transform uppercase">
                  {project.title}
                </h1>
                <div className="text-justify whitespace-pre-line">
                  <span className="font-semibold">Description</span> : {project.description}
                </div>
                {user?.uid !== project.user_id && (
                  <Button
                    onClick={onClick}
                    disabled={alreadyApplied}
                    className="w-fit bg-blue-600 text-white px-4 py-2"
                  >
                    {alreadyApplied ? "Applied" : "Apply"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
      <CreateProjectModal
        title={project.title}
        onChange={onChange}
        isOpen={isOpen}
      >
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
          className="flex flex-col gap-y-4"
          noValidate
        >
          <div>
            <label htmlFor="apply-name" className="text-sm text-neutral-800">Name</label>
            <Input
              id="apply-name"
              type="text"
              autoComplete="name"
              disabled={isLoading}
              aria-invalid={!!errors.name}
              aria-describedby="apply-name-error"
              {...register("name", { required: "Name is required" })}
              placeholder="Enter Name"
            />
            <FieldError id="apply-name-error" error={err("name")} />
          </div>
          <div>
            <label htmlFor="apply-email" className="text-sm text-neutral-800">Contact Email</label>
            <Input
              id="apply-email"
              type="email"
              autoComplete="email"
              disabled={isLoading}
              aria-invalid={!!errors.email}
              aria-describedby="apply-email-error"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
              })}
              placeholder="Enter Email"
            />
            <FieldError id="apply-email-error" error={err("email")} />
          </div>
          <div>
            <label htmlFor="apply-phone" className="text-sm text-neutral-800">Phone Number</label>
            <Input
              id="apply-phone"
              type="tel"
              autoComplete="tel"
              disabled={isLoading}
              aria-invalid={!!errors.phone_number}
              aria-describedby="apply-phone-error"
              {...register("phone_number", {
                required: "Phone number is required",
                pattern: { value: /^\+?[0-9\s-]{7,15}$/, message: "Enter a valid phone number" },
              })}
              placeholder="Enter Phone Number"
            />
            <FieldError id="apply-phone-error" error={err("phone_number")} />
          </div>
          <div>
            <label htmlFor="apply-link" className="text-sm text-neutral-800">Profile Link</label>
            <Input
              id="apply-link"
              type="url"
              disabled={isLoading}
              aria-invalid={!!errors.linkedin}
              aria-describedby="apply-link-error"
              {...register("linkedin", {
                required: "Profile link is required",
                pattern: { value: /^https?:\/\/\S+$/, message: "Enter a URL starting with http:// or https://" },
              })}
              placeholder="Enter your Profile URL (resume/LinkedIn/Portfolio)"
            />
            <FieldError id="apply-link-error" error={err("linkedin")} />
          </div>
          <div className="flex items-center w-full justify-center">
            <Button type="submit" disabled={isLoading} className="bg-blue-700 text-white w-auto px-8">
              {isLoading ? "Applying..." : "Apply"}
            </Button>
          </div>
        </form>
      </CreateProjectModal>
    </>
  );
};
export default Project;
