import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

export function Button({ className = "", variant = "default", ...props }: Props) {
  const base = "inline-flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-medium transition";
  const styles =
    variant === "outline"
      ? "border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900"
      : "bg-emerald-600 text-white hover:bg-emerald-700";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
