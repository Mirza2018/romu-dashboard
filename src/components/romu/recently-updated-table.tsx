import React from "react";
import Link from "next/link";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { INITIAL_MEDITATIONS, MeditationItem } from "@/lib/romu-data";
import { CategoryBadge } from "./category-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { PlacementBadge } from "./placement-badge";

export function RecentlyUpdatedTable() {
  const rows = INITIAL_MEDITATIONS.slice(0, 6);

  return (
    <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-2xs overflow-hidden">
      {/* Table Header */}
      <div className="p-5 flex items-center justify-between border-b border-[#F0ECE5]">
        <div>
          <h2 className="text-base font-bold text-stone-900 leading-tight">
            Recently updated
          </h2>
          <p className="text-xs text-stone-400 mt-0.5">
            The last changes made to the library
          </p>
        </div>

        <Link
          href="/dashboard/meditation"
          className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
        >
          View all
          <ChevronRight className="size-3.5" />
        </Link>
      </div>

      {/* Table Grid / List */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#F0ECE5] text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-[#FAF8F5]/50">
              <th className="py-3 px-5 font-semibold">MEDITATION</th>
              <th className="py-3 px-4 font-semibold">CATEGORY</th>
              <th className="py-3 px-4 font-semibold">DURATION</th>
              <th className="py-3 px-4 font-semibold">STATUS</th>
              <th className="py-3 px-4 font-semibold">PLACEMENT</th>
              <th className="py-3 px-4 font-semibold">UPDATED</th>
              <th className="py-3 px-5 text-right font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EFE9]">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-[#FAF8F5]/80 transition-colors group"
              >
                {/* 1. Meditation info */}
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="size-9 rounded-lg shrink-0 shadow-2xs"
                      style={{
                        background: `linear-gradient(135deg, ${row.gradient.from}, ${row.gradient.to})`,
                      }}
                    />
                    <div>
                      <Link
                        href={`/dashboard/meditation/edit/${row.id}`}
                        className="font-semibold text-stone-900 hover:text-[#D4704B] transition-colors leading-tight line-clamp-1 cursor-pointer"
                      >
                        {row.title}
                      </Link>
                      <p className="text-xs text-stone-400 mt-0.5">
                        {row.author} <span className="mx-1">·</span>{" "}
                        {row.actionNote}
                      </p>
                    </div>
                  </div>
                </td>

                {/* 2. Category */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <CategoryBadge category={row.category} />
                </td>

                {/* 3. Duration */}
                <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs font-mono">
                  {row.duration}
                </td>

                {/* 4. Status */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <StatusBadge status={row.status}>
                    {row.status === "published" ? "Published" : "Draft"}
                  </StatusBadge>
                </td>

                {/* 5. Placement */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <PlacementBadge placement={row.placement} />
                </td>

                {/* 6. Updated */}
                <td className="py-3.5 px-4 whitespace-nowrap text-xs text-stone-400">
                  {row.updated}
                </td>

                {/* 7. Row Actions */}
                <td className="py-3.5 px-5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                    aria-label="Actions"
                  >
                    <MoreHorizontal className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

