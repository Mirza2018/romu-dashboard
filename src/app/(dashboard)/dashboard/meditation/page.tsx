"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  ChevronDown,
  MoreHorizontal,
  Check,
} from "lucide-react";
import {
  INITIAL_MEDITATIONS,
  INITIAL_BREATHING,
  MeditationItem,
  BreathingItem,
} from "@/lib/romu-data";
import { CategoryBadge } from "@/components/romu/category-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { PlacementBadge } from "@/components/romu/placement-badge";
import { BulkActionBar } from "@/components/romu/bulk-action-bar";
import { cn } from "@/lib/utils";

type ActiveTab = "meditation" | "breathing";
type StatusFilter = "all" | "published" | "draft";

export default function MeditationAndBreathingPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("meditation");

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  // Data states
  const [meditations, setMeditations] =
    useState<MeditationItem[]>(INITIAL_MEDITATIONS);
  const [breathingExercises, setBreathingExercises] =
    useState<BreathingItem[]>(INITIAL_BREATHING);

  // Multi-selection state
  // Pre-select rows matching screenshot for fidelity (e.g. A softer morning & Coming back to yourself in Meditation, Sleep 4-7-8 in Breathing)
  const [selectedMeditationIds, setSelectedMeditationIds] = useState<string[]>([
    "2",
    "5",
  ]);
  const [selectedBreathingIds, setSelectedBreathingIds] = useState<string[]>([
    "b2",
  ]);

  // Current selections based on tab
  const selectedIds =
    activeTab === "meditation" ? selectedMeditationIds : selectedBreathingIds;
  const setSelectedIds =
    activeTab === "meditation"
      ? setSelectedMeditationIds
      : setSelectedBreathingIds;

  // Filtered Meditations
  const filteredMeditations = useMemo(() => {
    return meditations.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat =
        categoryFilter === "all" ||
        item.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [meditations, searchQuery, categoryFilter, statusFilter]);

  // Filtered Breathing
  const filteredBreathing = useMemo(() => {
    return breathingExercises.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [breathingExercises, searchQuery, statusFilter]);

  // Checkbox handlers
  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleToggleSelectAll = () => {
    const currentList =
      activeTab === "meditation" ? filteredMeditations : filteredBreathing;
    if (selectedIds.length === currentList.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentList.map((item) => item.id));
    }
  };

  // Bulk actions
  const handleBulkPublish = () => {
    if (activeTab === "meditation") {
      setMeditations((prev) =>
        prev.map((item) =>
          selectedMeditationIds.includes(item.id)
            ? { ...item, status: "published" }
            : item
        )
      );
    } else {
      setBreathingExercises((prev) =>
        prev.map((item) =>
          selectedBreathingIds.includes(item.id)
            ? { ...item, status: "published" }
            : item
        )
      );
    }
    setSelectedIds([]);
  };

  const handleBulkUnpublish = () => {
    if (activeTab === "meditation") {
      setMeditations((prev) =>
        prev.map((item) =>
          selectedMeditationIds.includes(item.id)
            ? { ...item, status: "draft" }
            : item
        )
      );
    } else {
      setBreathingExercises((prev) =>
        prev.map((item) =>
          selectedBreathingIds.includes(item.id)
            ? { ...item, status: "draft" }
            : item
        )
      );
    }
    setSelectedIds([]);
  };

  const handleBulkDelete = () => {
    if (activeTab === "meditation") {
      setMeditations((prev) =>
        prev.filter((item) => !selectedMeditationIds.includes(item.id))
      );
    } else {
      setBreathingExercises((prev) =>
        prev.filter((item) => !selectedBreathingIds.includes(item.id))
      );
    }
    setSelectedIds([]);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-stone-400">
            Content / Meditation & Breathing
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
            Meditation & Breathing
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            24 meditations <span className="mx-1">·</span> 3 breathing exercises
            <span className="mx-1">·</span> 21 published
          </p>
        </div>

        {/* Top Right Action Button */}
        <div>
          {activeTab === "meditation" ? (
            <Link
              href="/dashboard/meditation/edit/1"
              className="inline-flex items-center gap-1.5 bg-[#22201E] text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-[#33302C] transition-colors shadow-2xs cursor-pointer"
            >
              <Plus className="size-3.5" />
              New meditation
            </Link>
          ) : (
            <Link
              href="/dashboard/breathing/edit/b1"
              className="inline-flex items-center gap-1.5 bg-[#22201E] text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-[#33302C] transition-colors shadow-2xs cursor-pointer"
            >
              <Plus className="size-3.5" />
              New breathing exercise
            </Link>
          )}
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="border-b border-[#EAE5DD] flex items-center gap-8">
        <button
          type="button"
          onClick={() => {
            setActiveTab("meditation");
            setSearchQuery("");
          }}
          className={cn(
            "pb-3 text-sm font-semibold transition-colors flex items-center gap-2 relative cursor-pointer",
            activeTab === "meditation"
              ? "text-stone-900 border-b-2 border-[#D4704B] -mb-[1px]"
              : "text-stone-400 hover:text-stone-700"
          )}
        >
          <span>Meditation</span>
          <span className="text-xs font-medium text-stone-400">24</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("breathing");
            setSearchQuery("");
          }}
          className={cn(
            "pb-3 text-sm font-semibold transition-colors flex items-center gap-2 relative cursor-pointer",
            activeTab === "breathing"
              ? "text-stone-900 border-b-2 border-[#D4704B] -mb-[1px]"
              : "text-stone-400 hover:text-stone-700"
          )}
        >
          <span>Breathing</span>
          <span className="text-xs font-medium text-stone-400">3</span>
        </button>
      </div>

      {/* 3. Search and Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Search input */}
        <div className="relative w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === "meditation"
                ? "Search by title or narrator"
                : "Search breathing exercises"
            }
            className="w-full bg-white border border-[#E2DDD5] rounded-full pl-9 pr-4 py-2 text-xs text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#D4704B] transition-colors shadow-2xs"
          />
        </div>

        {/* Right: Dropdowns & Status Pills */}
        <div className="flex items-center gap-3">
          {/* Category Dropdown (Meditation tab only) */}
          {activeTab === "meditation" && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                className="inline-flex items-center gap-2 bg-white border border-[#E2DDD5] rounded-full px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
              >
                <span>
                  {categoryFilter === "all"
                    ? "All categories"
                    : categoryFilter}
                </span>
                <ChevronDown className="size-3.5 text-stone-400" />
              </button>

              {categoryDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1.5 z-20">
                  {[
                    { label: "All categories", value: "all" },
                    { label: "For sleep", value: "For sleep" },
                    { label: "For mornings", value: "For mornings" },
                    { label: "Calm down", value: "Calm down" },
                    { label: "Overthinking", value: "Overthinking" },
                  ].map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => {
                        setCategoryFilter(cat.value);
                        setCategoryDropdownOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between",
                        categoryFilter === cat.value
                          ? "bg-[#F3EFEA] font-semibold text-stone-900"
                          : "text-stone-600 hover:bg-stone-50"
                      )}
                    >
                      {cat.label}
                      {categoryFilter === cat.value && (
                        <Check className="size-3 text-[#D4704B]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Status Pills Segmented Control */}
          <div className="flex items-center bg-[#F1ECE5] p-0.5 rounded-full border border-stone-200/50">
            {(["all", "published", "draft"] as StatusFilter[]).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium capitalize transition-all cursor-pointer",
                  statusFilter === status
                    ? "bg-white text-stone-900 shadow-2xs font-semibold"
                    : "text-stone-500 hover:text-stone-800"
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Multi-select Bulk Actions Banner (appears when items are selected) */}
      <BulkActionBar
        selectedCount={selectedIds.length}
        onPublish={handleBulkPublish}
        onUnpublish={handleBulkUnpublish}
        onDelete={handleBulkDelete}
        onClear={() => setSelectedIds([])}
      />

      {/* 5. Main Table Container */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-2xs overflow-hidden">
        {activeTab === "meditation" ? (
          /* ================= Meditation Table ================= */
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#F0ECE5] text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-[#FAF8F5]/50">
                  <th className="py-3 px-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={
                        filteredMeditations.length > 0 &&
                        selectedIds.length === filteredMeditations.length
                      }
                      onChange={handleToggleSelectAll}
                      className="size-4 accent-[#22201E] rounded cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-4 font-semibold">MEDITATION</th>
                  <th className="py-3 px-4 font-semibold">CATEGORY</th>
                  <th className="py-3 px-4 font-semibold">DURATION</th>
                  <th className="py-3 px-4 font-semibold">STATUS</th>
                  <th className="py-3 px-4 font-semibold">PLACEMENT</th>
                  <th className="py-3 px-4 font-semibold">UPDATED</th>
                  <th className="py-3 px-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE9]">
                {filteredMeditations.map((row) => {
                  const isSelected = selectedIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={cn(
                        "hover:bg-[#FAF8F5]/80 transition-colors group",
                        isSelected && "bg-[#FAF8F5]/60"
                      )}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(row.id)}
                          className="size-4 accent-[#22201E] rounded cursor-pointer"
                        />
                      </td>

                      {/* Meditation details */}
                      <td className="py-3.5 px-4">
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
                              {row.author}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <CategoryBadge category={row.category} />
                      </td>

                      {/* Duration */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs font-mono">
                        {row.duration}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={row.status}>
                          {row.status === "published" ? "Published" : "Draft"}
                        </StatusBadge>
                      </td>

                      {/* Placement */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <PlacementBadge placement={row.placement} />
                      </td>

                      {/* Updated */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-xs text-stone-400">
                        {row.updated}
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* ================= Breathing Table ================= */
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#F0ECE5] text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-[#FAF8F5]/50">
                  <th className="py-3 px-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={
                        filteredBreathing.length > 0 &&
                        selectedIds.length === filteredBreathing.length
                      }
                      onChange={handleToggleSelectAll}
                      className="size-4 accent-[#22201E] rounded cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-4 font-semibold">EXERCISE</th>
                  <th className="py-3 px-4 font-semibold">PATTERN</th>
                  <th className="py-3 px-4 font-semibold">DURATIONS</th>
                  <th className="py-3 px-4 font-semibold">STATUS</th>
                  <th className="py-3 px-4 font-semibold">PLACEMENT</th>
                  <th className="py-3 px-4 font-semibold">UPDATED</th>
                  <th className="py-3 px-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE9]">
                {filteredBreathing.map((row) => {
                  const isSelected = selectedIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={cn(
                        "hover:bg-[#FAF8F5]/80 transition-colors group",
                        isSelected && "bg-[#FAF8F5]/60"
                      )}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(row.id)}
                          className="size-4 accent-[#22201E] rounded cursor-pointer"
                        />
                      </td>

                      {/* Exercise info */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="size-9 rounded-lg flex items-center justify-center shrink-0 shadow-2xs"
                            style={{
                              backgroundColor: row.iconBg,
                              color: row.iconColor,
                            }}
                          >
                            {/* Concentric rings icon representing breathing */}
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="size-5"
                            >
                              <circle cx="12" cy="12" r="9" opacity="0.3" />
                              <circle cx="12" cy="12" r="5" />
                              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                            </svg>
                          </div>
                          <div>
                            <Link
                              href={`/dashboard/breathing/edit/${row.id}`}
                              className="font-semibold text-stone-900 hover:text-[#D4704B] transition-colors leading-tight line-clamp-1 cursor-pointer"
                            >
                              {row.title}
                            </Link>
                            <p className="text-xs text-stone-400 mt-0.5">
                              {row.subtitle}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Pattern pill */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F1ECE6] text-[#44403C]">
                          {row.pattern}
                        </span>
                      </td>

                      {/* Durations */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs">
                        {row.durations}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={row.status}>
                          {row.status === "published" ? "Published" : "Draft"}
                        </StatusBadge>
                      </td>

                      {/* Placement */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <PlacementBadge placement={row.placement} />
                      </td>

                      {/* Updated */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-xs text-stone-400">
                        {row.updated}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* 6. Pagination Footer */}
        <div className="p-4 flex items-center justify-between border-t border-[#F0ECE5] text-xs text-stone-500">
          <div>
            {activeTab === "meditation"
              ? "Showing 1–8 of 24"
              : `Showing ${filteredBreathing.length} of ${filteredBreathing.length}`}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="size-7 rounded-md bg-[#22201E] text-white flex items-center justify-center font-semibold text-xs shadow-2xs cursor-pointer"
            >
              1
            </button>
            {activeTab === "meditation" && (
              <>
                <button
                  type="button"
                  className="size-7 rounded-md border border-[#E2DDD5] text-stone-700 hover:bg-stone-50 flex items-center justify-center font-medium text-xs transition-colors cursor-pointer"
                >
                  2
                </button>
                <button
                  type="button"
                  className="size-7 rounded-md border border-[#E2DDD5] text-stone-700 hover:bg-stone-50 flex items-center justify-center font-medium text-xs transition-colors cursor-pointer"
                >
                  3
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

