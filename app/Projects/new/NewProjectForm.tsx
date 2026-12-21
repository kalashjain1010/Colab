"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "react-hot-toast";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { LuBuilding2, LuGlobe2, LuShuffle } from "react-icons/lu";
import { twMerge } from "tailwind-merge";
import { userContext } from "@/app/hooks/useUser";
import { db } from "@/utils/firebase";
import { WorkType } from "@/types";
import Button, { buttonClasses } from "@/components/ui/Button";
import Field, { Input, Textarea } from "@/components/ui/Field";
import TagInput from "@/components/ui/TagInput";
import Skeleton from "@/components/ui/Skeleton";
import { MAX_SKILLS, SUGGESTED_SKILLS, WORK_TYPES } from "@/lib/projects";
import { detectSkills } from "@/lib/skills";

interface FormValues {
  title: string;
  role: string;
  work_type: WorkType | "";
  skills: string[];
  description: string;
}

const LIMITS = { title: 100, role: 60, description: 2000, descriptionMin: 40 };

const WORK_ICONS = { remote: LuGlobe2, hybrid: LuShuffle, onsite: LuBuilding2 } as const;
const WORK_HINTS = { remote: "Work from anywhere", hybrid: "Some time in person", onsite: "In person" } as const;

const NewProjectForm = () => {
  const router = useRouter();
  const context = useContext(userContext);
  const user = context?.user;
  const loading = context?.loading ?? true;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: "onTouched",
    defaultValues: { title: "", role: "", work_type: "", skills: [], description: "" },
  });
  const [title, role, description, skills] = useWatch({ control, name: ["title", "role", "description", "skills"] });
  const suggestions = [...new Set([...detectSkills(`${title} ${role} ${description}`, skills), ...SUGGESTED_SKILLS])];

  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=/Projects/new");
  }, [loading, user, router]);

  const onSubmit = async (values: FormValues) => {
    if (!user) return;
    try {
      const ref = await addDoc(collection(db, "projects"), {
        title: values.title.trim(),
        role: values.role.trim(),
        work_type: values.work_type,
        skills: values.skills,
        description: values.description.trim(),
        user_id: user.uid,
        applicants: [],
        created_at: serverTimestamp(),
      });
      toast.success("Your project is live");
      router.push(`/Projects/${ref.id}`);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Couldn't publish your project. Please try again.");
    }
  };

  if (loading || !user) {
    return (
      <div className="mt-8 space-y-6 rounded-card border border-line bg-surface p-6 shadow-card sm:p-8" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-11 w-full rounded-control" />
          </div>
        ))}
        <Skeleton className="h-36 w-full rounded-control" />
      </div>
    );
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
      <div className="space-y-2">
        <Field id="title" label="Project title" error={errors.title?.message} counter={`${title.length}/${LIMITS.title}`}>
          <Input
            id="title"
            placeholder="e.g. Offline-first survey app for field workers"
            maxLength={LIMITS.title}
            aria-invalid={!!errors.title}
            aria-describedby="title-desc"
            {...register("title", {
              validate: (v) => v.trim().length >= 6 || "Give your project a title of at least 6 characters",
            })}
          />
        </Field>

        <Field
          id="role"
          label="Who are you looking for?"
          optional
          hint="The role you need, e.g. Frontend Engineer or Product Designer"
          error={errors.role?.message}
        >
          <Input
            id="role"
            placeholder="e.g. Mobile Developer"
            maxLength={LIMITS.role}
            aria-invalid={!!errors.role}
            aria-describedby="role-desc"
            {...register("role")}
          />
        </Field>

        <fieldset className="space-y-1.5 pb-1">
          <legend className="text-sm font-medium text-ink">Work type</legend>
          <Controller
            control={control}
            name="work_type"
            rules={{ validate: (v) => !!v || "Choose how people will work with you" }}
            render={({ field }) => (
              <div role="radiogroup" aria-describedby="work_type-desc" className="grid gap-2 pt-1 sm:grid-cols-3">
                {WORK_TYPES.map((w) => {
                  const Icon = WORK_ICONS[w.value];
                  const checked = field.value === w.value;
                  return (
                    <label
                      key={w.value}
                      className={twMerge(
                        "flex cursor-pointer items-center gap-3 rounded-control border bg-surface p-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-600",
                        checked ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600" : "border-line-strong hover:border-ink/30"
                      )}
                    >
                      <input
                        type="radio"
                        name={field.name}
                        value={w.value}
                        checked={checked}
                        onChange={() => field.onChange(w.value)}
                        onBlur={field.onBlur}
                        className="sr-only"
                      />
                      <Icon className={twMerge("h-5 w-5 shrink-0", checked ? "text-brand-700" : "text-ink-subtle")} aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-medium text-ink">{w.label}</span>
                        <span className="block text-xs text-ink-subtle">{WORK_HINTS[w.value]}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          />
          <div id="work_type-desc" className="min-h-[1.25rem] text-[13px]">
            {errors.work_type && (
              <p role="alert" className="text-red-600">
                {errors.work_type.message}
              </p>
            )}
          </div>
        </fieldset>

        <Controller
          control={control}
          name="skills"
          rules={{ validate: (v) => v.length > 0 || "Add at least one skill so the right people find you" }}
          render={({ field }) => (
            <Field
              id="skills"
              label="Skills"
              hint={`Press Enter or comma to add. Up to ${MAX_SKILLS}.`}
              error={errors.skills?.message}
              counter={`${field.value.length}/${MAX_SKILLS}`}
            >
              <TagInput
                id="skills"
                ref={field.ref}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                max={MAX_SKILLS}
                suggestions={suggestions}
                invalid={!!errors.skills}
                describedBy="skills-desc"
                placeholder="e.g. React, Figma, Python"
              />
            </Field>
          )}
        />

        <Field
          id="description"
          label="Description"
          hint="What's the project, what will they work on, and how much time does it need?"
          error={errors.description?.message}
          counter={`${description.length}/${LIMITS.description}`}
        >
          <Textarea
            id="description"
            rows={7}
            maxLength={LIMITS.description}
            placeholder={"What are you building?\nWhat would they work on?\nTime commitment and timeline?"}
            aria-invalid={!!errors.description}
            aria-describedby="description-desc"
            {...register("description", {
              validate: (v) =>
                v.trim().length >= LIMITS.descriptionMin ||
                `Add a bit more detail (at least ${LIMITS.descriptionMin} characters)`,
            })}
          />
        </Field>
      </div>

      <div className="mt-4 flex flex-col-reverse gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-end">
        <Link href="/Projects" className={buttonClasses({ variant: "ghost" })}>
          Cancel
        </Link>
        <Button type="submit" size="lg" loading={isSubmitting}>
          {isSubmitting ? "Publishing…" : "Publish project"}
        </Button>
      </div>
    </form>
  );
};

export default NewProjectForm;
