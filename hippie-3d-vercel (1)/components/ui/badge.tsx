import * as React from "react";

type Props = React.HTMLAttributes<HTMLSpanElement>;

export function Badge({ className = "", ...props }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border border-zinc-200 bg-zinc-100 ${className}`}
      {...props}
    />
  );
}
