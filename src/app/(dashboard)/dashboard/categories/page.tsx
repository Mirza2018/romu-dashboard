"use client";

import React, { useState } from "react";
import {
  Plus,
  ChevronRight,
  Sprout,
  Headphones,
  Moon,
  Sun,
  UploadCloud,
  X,
} from "lucide-react";
import { INITIAL_CATEGORIES, CategoryItem } from "@/lib/romu-data";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const [categories, setCategories] =
    useState<CategoryItem[]>(INITIAL_CATEGORIES);
  // Default selected is "For sleep" (c3) matching screenshot 1
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("c3");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New category modal form state
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  const selectedCategory =
    categories.find((c) => c.id === selectedCategoryId) || categories[0];

  // Edit form states for selected category
  const [editName, setEditName] = useState(selectedCategory.name);
  const [editDesc, setEditDesc] = useState(selectedCategory.description);

  // Sync edit form when selected category changes
  const handleSelectCategory = (cat: CategoryItem) => {
    setSelectedCategoryId(cat.id);
    setEditName(cat.name);
    setEditDesc(cat.description);
  };

  const handleSaveChanges = () => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === selectedCategory.id
          ? {
              ...c,
              name: editName,
              description: editDesc,
              slug: editName.toLowerCase().replace(/\s+/g, "-"),
            }
          : c
      )
    );
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const newId = `c${categories.length + 1}`;
    const newCat: CategoryItem = {
      id: newId,
      name: newCatName,
      description: newCatDesc,
      sessionsCount: 0,
      publishedCount: 0,
      slug: newCatName.toLowerCase().replace(/\s+/g, "-"),
      iconBg: "#F3EFEA",
      iconColor: "#574A3D",
      iconType: "sun",
      iconFile: "category-icon.svg",
      iconFileSize: "2 KB · SVG",
    };

    setCategories([...categories, newCat]);
    setSelectedCategoryId(newId);
    setEditName(newCatName);
    setEditDesc(newCatDesc);
    setNewCatName("");
    setNewCatDesc("");
    setIsAddModalOpen(false);
  };

  const renderIcon = (type: CategoryItem["iconType"], className = "size-5") => {
    switch (type) {
      case "leaf":
        return <Sprout className={className} />;
      case "brain":
        return <Headphones className={className} />;
      case "moon":
        return <Moon className={className} />;
      case "sun":
        return <Sun className={className} />;
      default:
        return <Sun className={className} />;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-stone-400">
            Content / Categories
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
            Categories
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {categories.length} categories <span className="mx-1">·</span> shown in the Library grid in the app
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-[#22201E] text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-[#33302C] transition-colors shadow-2xs cursor-pointer shrink-0"
        >
          <Plus className="size-3.5" />
          Add new category
        </button>
      </div>

      {/* 2. Main Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Categories List (7 cols) */}
        <div className="md:col-span-7 space-y-3.5">
          {categories.map((cat) => {
            const isSelected = cat.id === selectedCategoryId;
            return (
              <div
                key={cat.id}
                onClick={() => handleSelectCategory(cat)}
                className={cn(
                  "bg-white rounded-2xl border p-4.5 flex items-center justify-between transition-all cursor-pointer shadow-2xs group",
                  isSelected
                    ? "border-stone-800 ring-1 ring-stone-800"
                    : "border-[#EAE5DD] hover:border-stone-400"
                )}
              >
                {/* Left: Icon + Titles */}
                <div className="flex items-center gap-3.5">
                  <div
                    className="size-11 rounded-full flex items-center justify-center shrink-0 shadow-2xs"
                    style={{
                      backgroundColor: cat.iconBg,
                      color: cat.iconColor,
                    }}
                  >
                    {renderIcon(cat.iconType, "size-5")}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 group-hover:text-[#D4704B] transition-colors leading-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Right: Sessions count & chevron */}
                <div className="flex items-center gap-3 text-right shrink-0">
                  <div>
                    <span className="text-xs font-semibold text-stone-800 block">
                      {cat.sessionsCount} sessions
                    </span>
                    <span className="text-[11px] text-stone-400 block mt-0.5">
                      {cat.publishedCount} published
                      {cat.draftsCount ? ` · ${cat.draftsCount} draft` : ""}
                    </span>
                  </div>
                  <ChevronRight
                    className={cn(
                      "size-4 transition-colors",
                      isSelected ? "text-stone-800" : "text-stone-400 group-hover:text-stone-700"
                    )}
                  />
                </div>
              </div>
            );
          })}

          <p className="text-xs text-stone-400 pt-1">
            Sessions are ordered by newest first inside each category.
          </p>
        </div>

        {/* Right Column: Edit Category Panel (5 cols) */}
        <div className="md:col-span-5 bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900">Edit category</h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F1ECE6] text-[#6E645A]">
              {selectedCategory.sessionsCount} sessions
            </span>
          </div>

          {/* Name field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
              <label htmlFor="edit-name">Name</label>
              <span className="text-stone-400">{editName.length} / 20</span>
            </div>
            <input
              id="edit-name"
              type="text"
              maxLength={20}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
            />
          </div>

          {/* Description field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
              <label htmlFor="edit-desc">Description</label>
              <span className="text-stone-400">{editDesc.length} / 60</span>
            </div>
            <textarea
              id="edit-desc"
              rows={2}
              maxLength={60}
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors resize-none leading-relaxed"
            />
            <p className="text-[11px] text-stone-400">
              Shown under the name on the category tile. Keep it to two short lines.
            </p>
          </div>

          {/* Icon field */}
          <div className="space-y-1.5">
            <label className="block text-xs text-stone-600 font-medium">Icon</label>
            <div className="bg-[#FAF7F2] border border-[#EAE5DD] rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="size-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: selectedCategory.iconBg,
                    color: selectedCategory.iconColor,
                  }}
                >
                  {renderIcon(selectedCategory.iconType, "size-4.5")}
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-900">
                    {selectedCategory.iconFile}
                  </p>
                  <p className="text-[10px] text-stone-400">
                    {selectedCategory.iconFileSize}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  className="font-semibold text-stone-800 hover:text-[#D4704B] transition-colors cursor-pointer"
                >
                  Replace
                </button>
                <button
                  type="button"
                  className="font-semibold text-[#E56B55] hover:text-[#d3543d] transition-colors cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="text-[11px] text-stone-400">
              SVG or PNG <span className="mx-1">·</span> at least 96 × 96 <span className="mx-1">·</span> transparent background
            </p>
          </div>

          {/* URL slug */}
          <div className="space-y-1.5">
            <label className="block text-xs text-stone-600 font-medium">URL slug</label>
            <input
              type="text"
              readOnly
              value={selectedCategory.slug}
              className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-xs text-stone-500 font-mono outline-none cursor-default"
            />
            <p className="text-[11px] text-stone-400">
              Set automatically from the name. Used in links to this category.
            </p>
          </div>

          {/* Replace or delete */}
          <div className="pt-2 border-t border-[#F0ECE5] space-y-1">
            <p className="text-xs font-semibold text-stone-800">
              Replace or delete
            </p>
            <p className="text-[11px] text-stone-400 leading-snug">
              Move this category&apos;s {selectedCategory.sessionsCount} sessions to another category first. Sessions are never deleted with a category.
            </p>
            <button
              type="button"
              className="text-xs font-semibold text-[#E56B55] hover:text-[#d45842] transition-colors cursor-pointer pt-0.5 block"
            >
              Move sessions &amp; delete
            </button>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-[#F0ECE5] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setEditName(selectedCategory.name);
                setEditDesc(selectedCategory.description);
              }}
              className="px-4 py-1.5 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveChanges}
              className="px-4 py-1.5 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
            >
              Save changes
            </button>
          </div>
        </div>
      </div>

      {/* 3. Add New Category Modal (Image 3) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-xl w-full max-w-md p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-stone-900 leading-tight">
                  Add new category
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  It appears in the app&apos;s Library once it has a published session.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="size-7 rounded-full bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                  <label htmlFor="new-cat-name">Name</label>
                  <span className="text-stone-400">{newCatName.length} / 20</span>
                </div>
                <input
                  id="new-cat-name"
                  type="text"
                  maxLength={20}
                  placeholder="e.g. For focus"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                  <label htmlFor="new-cat-desc">Description</label>
                  <span className="text-stone-400">{newCatDesc.length} / 60</span>
                </div>
                <textarea
                  id="new-cat-desc"
                  rows={2}
                  maxLength={60}
                  placeholder="One short line shown under the name on the tile"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors resize-none leading-relaxed"
                />
              </div>

              {/* Icon dropzone */}
              <div className="space-y-1.5">
                <label className="block text-xs text-stone-600 font-medium">Icon</label>
                <div className="border-2 border-dashed border-[#DDD7CC] rounded-xl p-6 flex flex-col items-center justify-center text-center bg-[#FAFAF8] hover:bg-[#F6F4ED] transition-colors cursor-pointer">
                  <UploadCloud className="size-5 text-stone-400 mb-1.5" />
                  <p className="text-xs font-semibold text-stone-800">
                    Drop an icon here, or <span className="underline">browse</span>
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    SVG or PNG <span className="mx-1">·</span> at least 96 × 96 <span className="mx-1">·</span> transparent background
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-[#F0ECE5] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
                >
                  Create category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

