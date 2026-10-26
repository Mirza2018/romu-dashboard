import React from "react";
import { cn } from "@/lib/utils";

interface PlacementBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  placement?: "Featured" | "Recommended" | string;
}

export function PlacementBadge({
  placement,
  className,
  ...props
}: PlacementBadgeProps) {
  if (!placement || placement === "—" || placement === "-") {
    return <span className="text-stone-400 font-medium">—</span>;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-normal border border-stone-200/90 text-stone-700 bg-white shadow-2xs",
        className
      )}
      {...props}
    >
      {placement}
    </span>
  );
}

