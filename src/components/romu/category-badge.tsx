import React from "react";
import { cn } from "@/lib/utils";
import { ROMU_COLORS, RomuCategoryKey } from "@/lib/colors";

export type CategoryType =
  | "For sleep"
  | "For mornings"
  | "Calm down"
  | "Overthinking"
  | string;

interface CategoryBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: CategoryType;
  showDot?: boolean;
}

const CATEGORY_MAP: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  "for sleep": ROMU_COLORS.categories["for-sleep"],
  "for-sleep": ROMU_COLORS.categories["for-sleep"],
  "for mornings": ROMU_COLORS.categories["for-mornings"],
  "for-mornings": ROMU_COLORS.categories["for-mornings"],
  "calm down": ROMU_COLORS.categories["calm-down"],
  "calm-down": ROMU_COLORS.categories["calm-down"],
  overthinking: ROMU_COLORS.categories["overthinking"],
};

export function CategoryBadge({
  category,
  showDot = false,
  className,
  ...props
}: CategoryBadgeProps) {
  const key = category.toLowerCase().trim();
  const theme = CATEGORY_MAP[key] || {
    bg: "#EFECE6",
    text: "#4F4A45",
    border: "#E3DDD3",
    dot: "#8C857B",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors border",
        className
      )}
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        borderColor: theme.border,
      }}
      {...props}
    >
      {showDot && (
        <span
          className="size-1.5 rounded-full shrink-0"
          style={{ backgroundColor: theme.dot }}
        />
      )}
      {category}
    </span>
  );
}

