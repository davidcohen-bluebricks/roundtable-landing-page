"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { rsvpSchema, type RsvpInput } from "@/lib/schema";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function RsvpForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RsvpInput>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      jobTitle: "",
      problem: "",
      website: "",
    },
  });

  const [problemLength, setProblemLength] = useState(0);
  const problemField = register("problem");

  const onSubmit = async (data: RsvpInput) => {
    setStatus("submitting");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        throw new Error(body.error ?? "Something went wrong");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-md border border-zinc-200 bg-white p-8">
        <h3 className="text-xl font-semibold text-zinc-900">
          Thanks &mdash; you&rsquo;re on the list.
        </h3>
        <p className="mt-3 text-base text-zinc-600">
          We&rsquo;ll be in touch shortly with a calendar invite for May 22.
          Looking forward to the conversation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-md border border-zinc-200 bg-white p-6 sm:p-8"
    >
      {/* Honeypot — hidden from real users, catches bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="First name"
          error={errors.firstName?.message}
          input={
            <input
              type="text"
              autoComplete="given-name"
              {...register("firstName")}
              className={inputClass(!!errors.firstName)}
            />
          }
        />
        <Field
          label="Last name"
          error={errors.lastName?.message}
          input={
            <input
              type="text"
              autoComplete="family-name"
              {...register("lastName")}
              className={inputClass(!!errors.lastName)}
            />
          }
        />
        <Field
          label="Work email"
          error={errors.email?.message}
          input={
            <input
              type="email"
              autoComplete="email"
              {...register("email")}
              className={inputClass(!!errors.email)}
            />
          }
        />
        <Field
          label="Company"
          error={errors.company?.message}
          input={
            <input
              type="text"
              autoComplete="organization"
              {...register("company")}
              className={inputClass(!!errors.company)}
            />
          }
        />
        <Field
          className="sm:col-span-2"
          label="Job title"
          error={errors.jobTitle?.message}
          input={
            <input
              type="text"
              autoComplete="organization-title"
              {...register("jobTitle")}
              className={inputClass(!!errors.jobTitle)}
            />
          }
        />
        <Field
          className="sm:col-span-2"
          label="What AI-in-infra problem are you tackling? (optional)"
          hint={`${problemLength}/280`}
          error={errors.problem?.message}
          input={
            <textarea
              rows={3}
              maxLength={280}
              {...problemField}
              onChange={(e) => {
                setProblemLength(e.target.value.length);
                problemField.onChange(e);
              }}
              className={inputClass(!!errors.problem)}
            />
          }
        />
      </div>

      {status === "error" && errorMessage && (
        <p className="mt-5 text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting…" : "Request your seat"}
      </button>
      <p className="mt-4 text-xs text-zinc-500">
        We&rsquo;ll only use these details to coordinate the roundtable.
      </p>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return [
    "block w-full rounded-md border bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400",
    "focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900",
    hasError ? "border-red-400" : "border-zinc-300",
  ].join(" ");
}

function Field({
  label,
  error,
  hint,
  input,
  className,
}: {
  label: string;
  error?: string;
  hint?: string;
  input: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="flex items-center justify-between text-sm font-medium text-zinc-900">
        <span>{label}</span>
        {hint && <span className="text-xs text-zinc-400">{hint}</span>}
      </span>
      <span className="mt-2 block">{input}</span>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
