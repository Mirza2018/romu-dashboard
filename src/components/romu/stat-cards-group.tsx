import React from "react";
import { Users, CreditCard, Music } from "lucide-react";
import { SparklineChart } from "./sparkline-chart";

export function StatCardsGroup() {
  const usersSparkline = [
    1000, 1020, 1040, 1060, 1090, 1120, 1150, 1180, 1210, 1240, 1260, 1284,
  ];

  const earningsSparkline = [
    2100, 2250, 2080, 2400, 2300, 2550, 2420, 2680, 2590, 2750, 2680, 2840,
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* 1. Users Card */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 flex flex-col justify-between shadow-2xs">
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between text-stone-500 mb-3">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-stone-500" />
              <span className="text-sm font-medium text-stone-700">Users</span>
            </div>
            <span className="text-xs text-stone-400">Last 30 days</span>
          </div>

          {/* Value + Growth Badge */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl font-bold tracking-tight text-stone-900">
              1,284
            </span>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EBF5EE] text-[#2D7A58]">
                ↑ 7.2%
              </span>
              <span className="text-xs text-stone-400">vs Aug</span>
            </div>
          </div>

          {/* Terracotta Chart */}
          <div className="pt-1 pb-2">
            <SparklineChart data={usersSparkline} variant="users" height={48} />
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#F3EFE9] text-xs text-stone-500">
          <span className="font-medium text-stone-700">312</span> on free trial
          {" · "}
          <span className="font-medium text-stone-700">972</span> subscribed
        </div>
      </div>

      {/* 2. Earnings Card */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 flex flex-col justify-between shadow-2xs">
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between text-stone-500 mb-3">
            <div className="flex items-center gap-2">
              <CreditCard className="size-4 text-stone-500" />
              <span className="text-sm font-medium text-stone-700">Earnings</span>
            </div>
            <span className="text-xs text-stone-400">September</span>
          </div>

          {/* Value + Growth Badge */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl font-bold tracking-tight text-stone-900">
              €2,840
            </span>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EBF5EE] text-[#2D7A58]">
                ↑ 12%
              </span>
              <span className="text-xs text-stone-400">vs Aug</span>
            </div>
          </div>

          {/* Terracotta Chart */}
          <div className="pt-1 pb-2">
            <SparklineChart
              data={earningsSparkline}
              variant="earnings"
              height={48}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#F3EFE9] text-xs text-stone-400">
          Net of App Store & Google Play fees
        </div>
      </div>

      {/* 3. Library Card */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 flex flex-col justify-between shadow-2xs">
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between text-stone-500 mb-3">
            <div className="flex items-center gap-2">
              <Music className="size-4 text-stone-500" />
              <span className="text-sm font-medium text-stone-700">Library</span>
            </div>
            <span className="text-xs text-stone-400">4 categories · 3 breathing</span>
          </div>

          {/* Value + Subtitle + Badge */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold tracking-tight text-stone-900">
              24
            </span>
            <span className="text-sm text-stone-500">meditations</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#F1ECE6] text-[#6E645A]">
              +3 this month
            </span>
          </div>

          {/* Split Progress Bar */}
          <div className="mb-3">
            <div className="h-2 w-full rounded-full overflow-hidden flex bg-stone-100 gap-1">
              {/* 18 Published = 75% */}
              <div
                className="h-full bg-[#5B9B78] rounded-full"
                style={{ width: "75%" }}
                title="18 Published"
              />
              {/* 6 Drafts = 25% */}
              <div
                className="h-full bg-[#DEB065] rounded-full"
                style={{ width: "25%" }}
                title="6 Drafts"
              />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#5B9B78]" />
              <span className="font-semibold text-stone-800">18</span>
              <span className="text-stone-500">Published</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#DEB065]" />
              <span className="font-semibold text-stone-800">6</span>
              <span className="text-stone-500">Drafts</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#F3EFE9] text-xs font-medium text-stone-700">
          2 drafts ready to review
        </div>
      </div>
    </div>
  );
}

