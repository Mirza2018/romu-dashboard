"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { INITIAL_BREATHING } from "@/lib/romu-data";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

export default function EditBreathingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const item =
    INITIAL_BREATHING.find((b) => b.id === id) || INITIAL_BREATHING[0];

  // Form states
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(
    "A long, unhurried exhale that tells the body it is safe to slow down. Best when the mind is racing or after a stressful moment."
  );
  const [subtitle, setSubtitle] = useState(item.subtitle);
  const [status, setStatus] = useState<"draft" | "published">(item.status);
  const [inhale, setInhale] = useState(item.inhale ?? 4);
  const [hold1, setHold1] = useState(item.hold1 ?? 2);
  const [exhale, setExhale] = useState(item.exhale ?? 6);
  const [hold2, setHold2] = useState(item.hold2 ?? 0);
  const [selectedLengths, setSelectedLengths] = useState<string[]>([
    "1 min",
    "3 min",
    "5 min",
  ]);
  const [isFeatured, setIsFeatured] = useState<boolean>(item.placement === "Featured");
  const [isRecommended, setIsRecommended] = useState<boolean>(
    item.placement === "Recommended"
  );

  const toggleLength = (len: string) => {
    if (selectedLengths.includes(len)) {
      setSelectedLengths(selectedLengths.filter((l) => l !== len));
    } else {
      setSelectedLengths([...selectedLengths, len]);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      {/* 1. Header / Breadcrumbs */}
      <div>
        <Link
          href="/dashboard/meditation"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="size-3.5" />
          Meditation & Breathing / Breathing / Edit
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
            {title || "Untitled exercise"}
          </h1>
          <StatusBadge status={status}>
            {status === "published" ? "Published" : "Draft"}
          </StatusBadge>
        </div>
        <p className="text-xs text-stone-400 mt-1">Last saved 3 days ago</p>
      </div>

      {/* 2. Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column (8 cols) */}
        <div className="md:col-span-8 space-y-6">
          {/* Card: Details */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
            <h2 className="text-base font-bold text-stone-900">Details</h2>

            {/* Title field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                <label htmlFor="b-title">Title</label>
                <span className="text-stone-400">{title.length} / 60</span>
              </div>
              <input
                id="b-title"
                type="text"
                value={title}
                maxLength={60}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
              />
            </div>

            {/* Description field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                <label htmlFor="b-desc">Description</label>
                <span className="text-stone-400">{description.length} / 240</span>
              </div>
              <textarea
                id="b-desc"
                rows={3}
                maxLength={240}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors resize-none leading-relaxed"
              />
            </div>

            {/* Short subtitle field */}
            <div className="space-y-1.5">
              <label htmlFor="b-sub" className="block text-xs text-stone-600 font-medium">
                Short subtitle
              </label>
              <input
                id="b-sub"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Card: Breathing Pattern */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-base font-bold text-stone-900">
                Breathing pattern
              </h2>
              <span className="text-xs text-stone-400">
                Seconds per phase · set a hold to 0 to skip it
              </span>
            </div>

            {/* 4 Phase inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Inhale */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">Inhale</span>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={inhale}
                    onChange={(e) => setInhale(Number(e.target.value))}
                    className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-9 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                    sec
                  </span>
                </div>
              </div>

              {/* Hold */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">Hold</span>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={hold1}
                    onChange={(e) => setHold1(Number(e.target.value))}
                    className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-9 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                    sec
                  </span>
                </div>
              </div>

              {/* Exhale */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">Exhale</span>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={exhale}
                    onChange={(e) => setExhale(Number(e.target.value))}
                    className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-9 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                    sec
                  </span>
                </div>
              </div>

              {/* Hold */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">Hold</span>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={hold2}
                    onChange={(e) => setHold2(Number(e.target.value))}
                    className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-9 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                    sec
                  </span>
                </div>
              </div>
            </div>

            {/* Session lengths selector */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-medium text-stone-600">
                Session lengths
              </span>
              <div className="flex items-center gap-2">
                {["1 min", "3 min", "5 min", "10 min"].map((len) => {
                  const isSelected = selectedLengths.includes(len);
                  return (
                    <button
                      key={len}
                      type="button"
                      onClick={() => toggleLength(len)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer",
                        isSelected
                          ? "bg-[#22201E] text-white shadow-2xs font-semibold"
                          : "bg-[#F3EFEA] text-stone-600 hover:bg-[#EAE4DC]"
                      )}
                    >
                      {len}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-stone-400 pt-1">
              The pattern repeats until the chosen length ends — roughly 5
              cycles per minute at {inhale}–{hold1}–{exhale}.
            </p>
          </div>
        </div>

        {/* Right Column (4 cols) */}
        <div className="md:col-span-4 space-y-6">
          {/* Card: Status */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
            <h2 className="text-sm font-bold text-stone-900">Status</h2>

            <div className="flex items-center bg-[#F1ECE5] p-1 rounded-full">
              <button
                type="button"
                onClick={() => setStatus("draft")}
                className={cn(
                  "flex-1 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer text-center",
                  status === "draft"
                    ? "bg-[#22201E] text-white shadow-2xs font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                )}
              >
                Draft
              </button>
              <button
                type="button"
                onClick={() => setStatus("published")}
                className={cn(
                  "flex-1 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer text-center",
                  status === "published"
                    ? "bg-[#22201E] text-white shadow-2xs font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                )}
              >
                Published
              </button>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Published exercises appear in the app straight away. Drafts stay
              hidden.
            </p>
          </div>

          {/* Card: Icon */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-stone-900">Icon</h2>
              <button
                type="button"
                className="text-xs font-semibold text-[#D4704B] hover:text-[#b85b37] transition-colors cursor-pointer"
              >
                Replace
              </button>
            </div>

            {/* Icon preview box */}
            <div className="bg-[#FAF7F2] border border-[#EAE5DD] rounded-xl p-3 flex items-center gap-3">
              <div className="size-10 rounded-lg bg-[#E3EFE9] text-[#2A7253] flex items-center justify-center shrink-0">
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
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-stone-900 truncate">
                  calm-down.svg
                </p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  SVG <span className="mx-1">·</span> 4 KB{" "}
                  <span className="mx-1">·</span> 48×48
                </p>
              </div>
            </div>

            <p className="text-[11px] text-stone-400">
              SVG or PNG, square, min 96px
            </p>
          </div>

          {/* Card: Placement */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-stone-900">Placement</h2>

            {/* Featured toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-stone-800">Featured</p>
                <p className="text-[11px] text-stone-400">
                  Hero card on the Home screen
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFeatured(!isFeatured)}
                className={cn(
                  "w-11 h-6 rounded-full transition-colors relative cursor-pointer",
                  isFeatured ? "bg-[#22201E]" : "bg-stone-200"
                )}
              >
                <span
                  className={cn(
                    "size-4 rounded-full bg-white absolute top-1 transition-transform shadow-2xs",
                    isFeatured ? "left-6" : "left-1"
                  )}
                />
              </button>
            </div>

            {/* Recommended toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-stone-800">
                  Recommended
                </p>
                <p className="text-[11px] text-stone-400">
                  Shown in &ldquo;Recommended for you&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsRecommended(!isRecommended)}
                className={cn(
                  "w-11 h-6 rounded-full transition-colors relative cursor-pointer",
                  isRecommended ? "bg-[#22201E]" : "bg-stone-200"
                )}
              >
                <span
                  className={cn(
                    "size-4 rounded-full bg-white absolute top-1 transition-transform shadow-2xs",
                    isRecommended ? "left-6" : "left-1"
                  )}
                />
              </button>
            </div>
          </div>

          {/* Card: Details */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
            <h2 className="text-sm font-bold text-stone-900">Details</h2>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-500">
                <span>Created</span>
                <span className="font-medium text-stone-800">12 Sep 2026</span>
              </div>
              <div className="flex items-center justify-between text-stone-500">
                <span>Updated</span>
                <span className="font-medium text-stone-800">Today, 08:14</span>
              </div>
              <div className="flex items-center justify-between text-stone-500">
                <span>Sessions</span>
                <span className="font-semibold text-stone-800">1,284</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Action Bar */}
      <div className="pt-4 border-t border-[#EAE5DD] flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/dashboard/meditation")}
          className="text-xs font-semibold text-[#E56B55] hover:text-[#d45842] transition-colors cursor-pointer"
        >
          Delete exercise
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/dashboard/meditation")}
            className="px-5 py-2 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => router.push("/dashboard/meditation")}
            className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

