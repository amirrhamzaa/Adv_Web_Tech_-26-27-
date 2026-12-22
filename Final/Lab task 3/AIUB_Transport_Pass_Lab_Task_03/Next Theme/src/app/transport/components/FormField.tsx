import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  valid?: boolean;
  hint?: string;
  children: ReactNode;
};

export default function FormField({ id, label, error, valid, hint, children }: FormFieldProps) {
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {error ? (
        <p className="flex items-start gap-1.5 text-xs font-medium text-red-600" role="alert">
          <span aria-hidden="true">!</span>
          <span>{error}</span>
        </p>
      ) : valid ? (
        <p className="text-xs font-medium text-emerald-600">Looks good</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
