"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  Play,
  UploadCloud,
  Info,
} from "lucide-react";
import { INITIAL_MEDITATIONS } from "@/lib/romu-data";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

export default function EditMeditationPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const item =
    INITIAL_MEDITATIONS.find((m) => m.id === id) || INITIAL_MEDITATIONS[0];

  // Form states
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(
    item.description ||
      "Let the day loosen its hold. This gentle wind-down guides you out of your thoughts and into your body, softening each part of you, one breath at a time."
  );
  const [narrator, setNarrator] = useState(item.author || "Elena Rostova");
  const [status, setStatus] = useState<"draft" | "published">(item.status);
  const [category, setCategory] = useState<string>(item.category);
  const [isFeatured, setIsFeatured] = useState<boolean>(item.placement === "Featured");
  const [isRecommended, setIsRecommended] = useState<boolean>(
    item.placement === "Recommended"
  );

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      {/* 1. Header / Breadcrumbs */}
      <div>
        <Link
          href="/dashboard/meditation"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="size-3.5" />
          Meditation & Breathing / Edit
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
            {title || "Untitled meditation"}
          </h1>
          <StatusBadge status={status}>
            {status === "published" ? "Published" : "Draft"}
          </StatusBadge>
        </div>
        <p className="text-xs text-stone-400 mt-1">Last saved 2 hours ago</p>
      </div>

      {/* 2. Two-Column Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column (8 cols) */}
        <div className="md:col-span-8 space-y-6">
          {/* Card: Details */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
            <h2 className="text-base font-bold text-stone-900">Details</h2>

            {/* Title field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                <label htmlFor="title">Title</label>
                <span className="text-stone-400">{title.length} / 60</span>
              </div>
              <input
                id="title"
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
                <label htmlFor="description">Description</label>
                <span className="text-stone-400">{description.length} / 240</span>
              </div>
              <textarea
                id="description"
                rows={4}
                maxLength={240}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors resize-none leading-relaxed"
              />
            </div>

            {/* Narrator field */}
            <div className="space-y-1.5">
              <label htmlFor="narrator" className="block text-xs text-stone-600 font-medium">
                Narrator
              </label>
              <input
                id="narrator"
                type="text"
                value={narrator}
                onChange={(e) => setNarrator(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Card: Audio */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">Audio</h2>
              <button
                type="button"
                className="text-xs font-semibold text-[#D4704B] hover:text-[#b85b37] transition-colors cursor-pointer"
              >
                Replace file
              </button>
            </div>

            {/* Audio Waveform Container */}
            <div className="bg-[#FAF7F2] border border-[#EAE5DD] rounded-xl p-4 flex items-center gap-4">
              <button
                type="button"
                className="size-10 rounded-full bg-[#22201E] text-white flex items-center justify-center shrink-0 hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
              >
                <Play className="size-4 ml-0.5 fill-current" />
              </button>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-stone-900 truncate">
                  letting-go-of-the-day.m4a
                </p>
                <p className="text-xs text-stone-400 mt-0.5">
                  12.4 MB <span className="mx-1">·</span> AAC 128 kbps
                </p>

                {/* Animated / Static Waveform bars */}
                <div className="flex items-center gap-[2.5px] h-6 mt-2">
                  {[
                    40, 60, 30, 80, 50, 90, 70, 40, 65, 85, 30, 75, 95, 60,
                    45, 80, 70, 90, 55, 35, 65, 85, 45, 70, 30, 50, 40, 60,
                    30, 75, 45, 60, 25, 40, 20, 35, 25, 15,
                  ].map((heightPct, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "w-1 rounded-full transition-all",
                        idx < 18 ? "bg-[#D4704B]" : "bg-[#DDD6CB]"
                      )}
                      style={{ height: `${heightPct}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-sm font-mono font-semibold text-stone-800">
                  14:20
                </span>
                <p className="text-[10px] text-stone-400 mt-0.5">
                  Duration read from file
                </p>
              </div>
            </div>
          </div>

          {/* Card: Cover image */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-stone-900">Cover image</h2>

            <div className="flex items-center gap-4">
              {/* Existing preview */}
              <div
                className="w-24 h-28 rounded-xl overflow-hidden shrink-0 border border-[#EAE5DD] shadow-2xs"
                style={{
                  background:
                    "linear-gradient(135deg, #2c5364, #203a43, #0f2027)",
                }}
              >
                <div className="w-full h-full flex items-center justify-center text-white/50 text-[10px] p-2 text-center">
                  Cover Preview
                </div>
              </div>

              {/* Upload Dropzone */}
              <div className="flex-1 border-2 border-dashed border-[#DDD7CC] rounded-xl p-6 flex flex-col items-center justify-center text-center bg-[#FAFAF8] hover:bg-[#F6F4ED] transition-colors cursor-pointer">
                <UploadCloud className="size-5 text-stone-400 mb-1.5" />
                <p className="text-xs font-semibold text-stone-800">
                  Drop a new image or browse
                </p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  JPG or PNG <span className="mx-1">·</span> at least 1200 × 1500
                  <span className="mx-1">·</span> cropped to 4:5
                </p>
              </div>
            </div>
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
              Published sessions appear in the app straight away. Drafts stay
              hidden.
            </p>
          </div>

          {/* Card: Category */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
            <h2 className="text-sm font-bold text-stone-900">Category</h2>

            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Calm down", dot: "#2D7A58" },
                { name: "Overthinking", dot: "#D4704B" },
                { name: "For sleep", dot: "#78716C" },
                { name: "For mornings", dot: "#DEB065" },
              ].map((cat) => {
                const isSelected = category === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setCategory(cat.name)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer text-left",
                      isSelected
                        ? "bg-[#F3EFEA] border-stone-800 text-stone-900 font-semibold"
                        : "bg-white border-[#E2DDD5] text-stone-600 hover:border-stone-400"
                    )}
                  >
                    <span
                      className="size-2 rounded-full shrink-0"
                      style={{ backgroundColor: cat.dot }}
                    />
                    <span className="truncate">{cat.name}</span>
                  </button>
                );
              })}
            </div>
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

            {/* Warning / Notification Alert */}
            {isFeatured && (
              <div className="flex items-start gap-2.5 bg-[#FEF7E8] border border-[#FCE3B4] rounded-xl p-3 text-xs text-[#7A4E15]">
                <Info className="size-4 shrink-0 text-[#9E641B] mt-0.5" />
                <p className="leading-snug">
                  Only one session can be featured. Turning this on replaced
                  &ldquo;A softer morning&rdquo;.
                </p>
              </div>
            )}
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
                <span>Plays</span>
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
          Delete meditation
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

