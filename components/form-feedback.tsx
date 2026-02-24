"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface FormFeedbackProps {
  type: "success" | "error";
  message: string;
}

export function FormFeedback({ type, message }: FormFeedbackProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-lg border p-4 text-sm",
        type === "success"
          ? "border-chart-4/30 bg-chart-4/10 text-chart-4"
          : "border-destructive/30 bg-destructive/10 text-destructive"
      )}
    >
      {type === "success" ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      <span className="leading-relaxed">{message}</span>
    </div>
  );
}
