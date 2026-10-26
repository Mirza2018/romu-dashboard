import React from "react";
import { Lightbulb, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROMU_COLORS } from "@/lib/colors";

interface CalloutBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "tip" | "warning";
  children: React.ReactNode;
}

export function CalloutBanner({
  type = "tip",
  children,
  className,
  ...props
}: CalloutBannerProps) {
  const isWarning = type === "warning";
  const colors = isWarning ? ROMU_COLORS.warningCallout : ROMU_COLORS.callout;
  const Icon = isWarning ? Info : Lightbulb;

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-normal",
        className
      )}
      style={{
        backgroundColor: colors.bg,
        borderColor: colors.border,
        color: colors.text,
      }}
      {...props}
    >
      <Icon
        className="size-4 shrink-0"
        style={{ color: colors.icon }}
      />
      <div className="flex-1">{children}</div>
    </div>
  );
}

