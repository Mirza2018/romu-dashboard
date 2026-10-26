"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layout/auth-layout";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@romu.app");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Verification code sent to your email!");
      router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
    }, 600);
  };

  return (
    <AuthLayout
      heroQuote="Regain access to your content studio."
      title="Forgot password"
      subtitle="Enter your admin email and we'll send you a 6-digit code to verify your identity."
      footerHelp={
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1.5 font-semibold text-stone-700 hover:text-[#D4704B] transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          Back to sign in
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email field */}
        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="block text-xs font-semibold text-stone-700"
          >
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border border-[#E2DDD5] rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#D4704B] transition-colors shadow-2xs placeholder:text-stone-400"
            placeholder="admin@romu.app"
          />
        </div>

        {/* Submit button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#22201E] text-white py-3.5 rounded-full text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
          >
            {isLoading ? "Sending code..." : "Send verification code"}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
