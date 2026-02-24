"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { FormFeedback } from "./form-feedback";
import { Loader2 } from "lucide-react";

interface FormCardProps {
  children: ReactNode;
  onSubmit: (formData: FormData) => Promise<string>;
  submitLabel?: string;
}

export function FormCard({
  children,
  onSubmit,
  submitLabel = "Cadastrar",
}: FormCardProps) {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    const fd = new FormData(e.currentTarget);
    try {
      const msg = await onSubmit(fd);
      setFeedback({ type: "success", message: msg });
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Erro inesperado" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="flex flex-col gap-5">{children}</div>

      {feedback && (
        <div className="mt-5">
          <FormFeedback type={feedback.type} message={feedback.message} />
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitLabel}
      </button>
    </form>
  );
}
