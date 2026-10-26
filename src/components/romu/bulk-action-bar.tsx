import React from "react";
import { cn } from "@/lib/utils";

interface BulkActionBarProps {
  selectedCount: number;
  onPublish?: () => void;
  onUnpublish?: () => void;
  onDelete?: () => void;
  onClear?: () => void;
  className?: string;
}

export function BulkActionBar({
  selectedCount,
  onPublish,
  onUnpublish,
  onDelete,
  onClear,
  className,
}: BulkActionBarProps) {
  if (selectedCount <= 0) return null;

  return (
    <div
      className={cn(
        "w-full bg-[#242220] text-stone-100 rounded-xl px-4 py-2.5 flex items-center justify-between shadow-sm animate-in fade-in duration-150",
        className
      )}
    >
      <div className="flex items-center gap-6 text-sm">
        <span className="font-medium text-stone-200">
          {selectedCount} selected
        </span>

        <button
          type="button"
          onClick={onPublish}
          className="text-stone-300 hover:text-white transition-colors cursor-pointer"
        >
          Publish
        </button>

        <button
          type="button"
          onClick={onUnpublish}
          className="text-stone-300 hover:text-white transition-colors cursor-pointer"
        >
          Unpublish
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="text-[#E56B55] hover:text-[#f07b66] transition-colors cursor-pointer"
        >
          Delete
        </button>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="text-xs text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
      >
        Clear selection
      </button>
    </div>
  );
}

