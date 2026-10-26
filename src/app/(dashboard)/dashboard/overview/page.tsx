"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Plus } from "lucide-react";
import { StatCardsGroup } from "@/components/romu/stat-cards-group";
import { RecentlyUpdatedTable } from "@/components/romu/recently-updated-table";
import { CalloutBanner } from "@/components/romu/callout-banner";

export default function OverviewPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
            Overview
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
            Good morning, Amanda
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Here&apos;s what&apos;s live in the app today.
          </p>
        </div>

        {/* Search & Action Button */}
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search meditations..."
              className="w-full bg-white border border-[#E2DDD5] rounded-full pl-9 pr-4 py-2 text-xs text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#D4704B] transition-colors shadow-2xs"
            />
          </div>

          <Link
            href="/dashboard/meditation/edit/1"
            className="inline-flex items-center gap-1.5 bg-[#22201E] text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-[#33302C] transition-colors shrink-0 shadow-2xs cursor-pointer"
          >
            <Plus className="size-3.5" />
            New meditation
          </Link>
        </div>
      </div>

      {/* 3 Metric Stat Cards */}
      <StatCardsGroup />

      {/* Recently Updated Table Card */}
      <RecentlyUpdatedTable />

      {/* Bottom Notice Banner */}
      <CalloutBanner type="tip">
        Changes publish to the app instantly. Use Draft to prepare a session before it goes live.
      </CalloutBanner>
    </div>
  );
}
