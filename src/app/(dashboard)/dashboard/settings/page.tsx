"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  ChevronDown,
  Info,
  Check,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();

  // Profile Form States
  const [profileName, setProfileName] = useState("Amanda");
  const [profileEmail, setProfileEmail] = useState("admin@romu.app");
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Password Form States
  const [currentPassword, setCurrentPassword] = useState("admin12345");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("romu2026pass");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("romu2026pass");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Subscription Plans Form States
  const [monthlyPrice, setMonthlyPrice] = useState("11.99");
  const [yearlyPrice, setYearlyPrice] = useState("59.99");
  const [freeTrialDuration, setFreeTrialDuration] = useState("7 days");
  const [trialDropdownOpen, setTrialDropdownOpen] = useState(false);
  const [isSavingPlans, setIsSavingPlans] = useState(false);

  // Sign out confirmation modal
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  // Dynamic monthly equivalent for yearly price
  const yearlyNumeric = parseFloat(yearlyPrice.replace(/[^0-9.]/g, "")) || 0;
  const monthlyEquivalent =
    yearlyNumeric > 0 ? (yearlyNumeric / 12).toFixed(2) : "5.00";

  // Calculate discount percentage vs 12x monthly price
  const monthlyNumeric = parseFloat(monthlyPrice.replace(/[^0-9.]/g, "")) || 0;
  const discountPct =
    monthlyNumeric > 0 && yearlyNumeric > 0
      ? Math.round((1 - yearlyNumeric / (monthlyNumeric * 12)) * 100)
      : 58;

  // Password strength calculation
  const getPasswordStrength = () => {
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (/[0-9]/.test(newPassword) && /[a-zA-Z]/.test(newPassword)) score++;
    if (newPassword.length >= 10 && /[^a-zA-Z0-9]/.test(newPassword)) score++;
    return score;
  };
  const strengthScore = getPasswordStrength();

  // Handlers
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    if (!profileEmail.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setIsSavingProfile(true);
    setTimeout(() => {
      setIsSavingProfile(false);
      toast.success("Profile updated successfully");
    }, 400);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error("Please enter your current password");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setIsUpdatingPassword(true);
    setTimeout(() => {
      setIsUpdatingPassword(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password updated successfully");
    }, 400);
  };

  const handleSavePlans = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPlans(true);
    setTimeout(() => {
      setIsSavingPlans(false);
      toast.success("Subscription plans saved successfully");
    }, 400);
  };

  const handleSignOut = () => {
    toast.success("Signed out successfully");
    router.push("/sign-in");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* 1. Page Header */}
      <div>
        <span className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
          System / Settings
        </span>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
          Settings
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Your admin account and the app&apos;s subscription plans.
        </p>
      </div>

      {/* 2. Main Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* ================= Left Column: Profile & Password (7 cols) ================= */}
        <div className="md:col-span-7 space-y-6">
          {/* Card: Your profile */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">Your profile</h2>
              <div className="size-11 rounded-full bg-[#EBDCCB] text-[#574A3D] flex items-center justify-center font-bold text-base shrink-0 shadow-2xs">
                {profileName.charAt(0) || "A"}
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-name"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-email"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                />
                <p className="text-xs text-stone-400">
                  Used to sign in to the studio.
                </p>
              </div>

              {/* Save profile button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
                >
                  {isSavingProfile ? "Saving..." : "Save profile"}
                </button>
              </div>
            </form>
          </div>

          {/* Card: Change password */}
          <div className="bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
            <h2 className="text-base font-bold text-stone-900">Change password</h2>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {/* Current password */}
              <div className="space-y-1.5">
                <label
                  htmlFor="current-pw"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Current password
                </label>
                <div className="relative">
                  <input
                    id="current-pw"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowCurrentPassword(!showCurrentPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors p-1"
                    aria-label="Toggle password visibility"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* New password & Confirm password row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* New password */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="new-pw"
                    className="block text-xs text-stone-600 font-medium"
                  >
                    New password
                  </label>
                  <div className="relative">
                    <input
                      id="new-pw"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors p-1"
                      aria-label="Toggle password visibility"
                    >
                      {showNewPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm new password */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="confirm-pw"
                    className="block text-xs text-stone-600 font-medium"
                  >
                    Confirm new password
                  </label>
                  <div className="relative">
                    <input
                      id="confirm-pw"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-stone-900 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors p-1"
                      aria-label="Toggle password visibility"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password strength progress bar */}
              <div className="space-y-2 pt-1">
                <div className="grid grid-cols-3 gap-2 h-1.5">
                  <div
                    className={cn(
                      "rounded-full transition-colors",
                      strengthScore >= 1 ? "bg-[#5B9B78]" : "bg-stone-200"
                    )}
                  />
                  <div
                    className={cn(
                      "rounded-full transition-colors",
                      strengthScore >= 2 ? "bg-[#5B9B78]" : "bg-stone-200"
                    )}
                  />
                  <div
                    className={cn(
                      "rounded-full transition-colors",
                      strengthScore >= 3 ? "bg-[#5B9B78]" : "bg-stone-200"
                    )}
                  />
                </div>
                <p className="text-xs text-stone-400">
                  At least 8 characters. Add a number to make it stronger.
                </p>
              </div>

              {/* Update password button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
                >
                  {isUpdatingPassword ? "Updating..." : "Update password"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ================= Right Column: Subscription Plans (5 cols) ================= */}
        <div className="md:col-span-5 bg-white rounded-2xl border border-[#EAE5DD] p-6 shadow-2xs space-y-5">
          <div>
            <h2 className="text-base font-bold text-stone-900 leading-tight">
              Subscription plans
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Prices shown on the paywall
            </p>
          </div>

          <form onSubmit={handleSavePlans} className="space-y-4">
            {/* Plan 1: Monthly */}
            <div className="bg-[#FAF8F5] border border-[#EAE5DD] rounded-2xl p-4.5 space-y-2">
              <span className="text-xs font-bold text-stone-900 block">
                Monthly
              </span>

              <div className="flex items-center gap-3">
                <div className="relative w-32">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-stone-900">
                    €
                  </span>
                  <input
                    type="text"
                    value={monthlyPrice}
                    onChange={(e) => setMonthlyPrice(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded-xl pl-7 pr-3 py-2 text-sm font-bold text-stone-900 outline-none focus:border-[#D4704B] transition-colors shadow-2xs"
                  />
                </div>
                <span className="text-xs text-stone-500">per month</span>
              </div>

              <p className="text-[11px] text-stone-400 font-mono pt-1">
                Product ID <span className="text-stone-500">romu_monthly</span>
              </p>
            </div>

            {/* Plan 2: Yearly (Highlighted card) */}
            <div className="bg-white border-2 border-stone-800 rounded-2xl p-4.5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900">Yearly</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F9EDE4] text-[#B2533B]">
                  SAVE {discountPct > 0 ? `${discountPct}%` : "58%"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative w-32">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-stone-900">
                    €
                  </span>
                  <input
                    type="text"
                    value={yearlyPrice}
                    onChange={(e) => setYearlyPrice(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded-xl pl-7 pr-3 py-2 text-sm font-bold text-stone-900 outline-none focus:border-[#D4704B] transition-colors shadow-2xs"
                  />
                </div>
                <span className="text-xs text-stone-500">
                  per year <span className="mx-1">·</span> €{monthlyEquivalent} / month
                </span>
              </div>

              <p className="text-[11px] text-stone-400 font-mono pt-1">
                Product ID <span className="text-stone-500">romu_yearly</span>
              </p>
            </div>

            {/* Warning Alert Notice */}
            <div className="bg-[#FEF7E8] border border-[#FCE3B4] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#7A4E15]">
              <Info className="size-4 shrink-0 text-[#9E641B] mt-0.5" />
              <p className="leading-snug">
                Changing a price here updates the paywall text only. The real price must also be changed in App Store Connect and Google Play Console.
              </p>
            </div>

            {/* Free Trial selector */}
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-bold text-stone-900 block">
                Free trial
              </span>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTrialDropdownOpen(!trialDropdownOpen)}
                    className="w-32 inline-flex items-center justify-between bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{freeTrialDuration}</span>
                    <ChevronDown className="size-3.5 text-stone-400" />
                  </button>

                  {trialDropdownOpen && (
                    <div className="absolute left-0 bottom-full mb-1 w-32 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1 z-20">
                      {["3 days", "7 days", "14 days", "30 days"].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setFreeTrialDuration(d);
                            setTrialDropdownOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-3.5 py-1.5 text-xs transition-colors flex items-center justify-between",
                            freeTrialDuration === d
                              ? "bg-[#F3EFEA] font-semibold text-stone-900"
                              : "text-stone-600 hover:bg-stone-50"
                          )}
                        >
                          {d}
                          {freeTrialDuration === d && (
                            <Check className="size-3 text-[#D4704B]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <span className="text-xs text-stone-500">
                  Applies to both plans.
                </span>
              </div>
            </div>

            {/* Save plans button */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSavingPlans}
                className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
              >
                {isSavingPlans ? "Saving..." : "Save plans"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 3. Bottom Row: Signed In & Sign out Card */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] p-4.5 flex items-center justify-between shadow-2xs">
        <div>
          <p className="text-xs font-semibold text-stone-900">
            Signed in as {profileEmail}
          </p>
          <p className="text-[11px] text-stone-400 mt-0.5">
            Last sign-in today at 08:02 from Vilnius
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSignOutModal(true)}
          className="px-5 py-2 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
        >
          Sign out
        </button>
      </div>

      {/* 4. Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-xl w-full max-w-sm p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-[#FDECE7] text-[#D44333] flex items-center justify-center shrink-0">
                <LogOut className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900">Sign out</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Are you sure you want to sign out of Romu?
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0ECE5] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSignOutModal(false)}
                className="px-4 py-2 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-5 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
