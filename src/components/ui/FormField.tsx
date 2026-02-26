"use client";

import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  required?: boolean;
}

export default function FormField({ label, name, required, className, ...props }: FormFieldProps) {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-[var(--foreground)]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        {...register(name)}
        className={cn(
          "w-full px-4 py-2.5 text-sm border rounded-xl focus:outline-none transition-colors",
          error
            ? "border-red-400 focus:border-red-500 bg-red-50"
            : "border-[var(--border)] focus:border-[var(--primary)] bg-white",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
