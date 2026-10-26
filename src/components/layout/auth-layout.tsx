import React, { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import AllImages from "@/assets/AllImages";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  children: ReactNode;
  heroQuote?: string;
  title: string;
  subtitle: string;
  footerHelp?: ReactNode;
  className?: string;
}

export function AuthLayout({
  children,
  heroQuote = "A quiet place to shape every session.",
  title,
  subtitle,
  footerHelp,
  className,
}: AuthLayoutProps) {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex p-3 sm:p-4 md:p-6 font-sans">
      <div className="w-full flex flex-col lg:flex-row bg-[#F7F5F0] rounded-3xl overflow-hidden min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-3rem)]">
        {/* ================= Left Column: Hero Photo Banner ================= */}
        <div className="hidden lg:flex lg:w-1/2 relative rounded-[28px] overflow-hidden shadow-sm m-2">
          {/* Background image */}
          <Image
            src={AllImages.login}
            alt="Romu studio background"
            fill
            priority
            className="object-cover object-center"
          />

          {/* Subtle gradient vignette overlay for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

          {/* Top Left: White Logo from assets */}
          <div className="absolute top-0 left-0 p-10 z-10">
            <Image
              src={AllImages.whiteLogo}
              alt="Romu logo"
              width={112}
              height={52}
              priority
              className="h-auto w-28 object-contain drop-shadow-xs"
            />
          </div>

          {/* Bottom Left: Inspiring quote text */}
          <div className="absolute bottom-0 left-0 p-10 md:p-12 z-10 max-w-lg">
            <h2 className="text-3xl xl:text-4xl font-bold leading-[1.15] text-white tracking-tight drop-shadow-sm">
              {heroQuote}
            </h2>
          </div>
        </div>

        {/* ================= Right Column: Form Area ================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          {/* Top Spacer / Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <Image
              src={AllImages.logo}
              alt="Romu"
              width={96}
              height={44}
              priority
              className="h-auto w-24 object-contain"
            />
          </div>
          <div className="hidden lg:block" />

          {/* Form Container */}
          <div className="w-full max-w-sm sm:max-w-md mx-auto my-auto space-y-7">
            {/* Dark Studio Logo above title on desktop */}
            <div className="hidden lg:block">
              <Link href="/dashboard/overview" className="inline-block">
                <Image
                  src={AllImages.logo}
                  alt="Romu logo"
                  width={110}
                  height={50}
                  priority
                  className="h-auto w-28 object-contain"
                />
              </Link>
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 leading-tight">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500">
                {subtitle}
              </p>
            </div>

            {/* Main Form Content */}
            <div className={cn("space-y-4", className)}>
              {children}
            </div>

            {/* Trouble signing in help link */}
            {footerHelp && (
              <div className="pt-2 text-center text-xs text-stone-400">
                {footerHelp}
              </div>
            )}
          </div>

          {/* Bottom Copyright & Legal */}
          <div className="pt-8 text-center text-xs text-stone-400">
            © {year} Romù <span className="mx-1.5">·</span> Privacy
          </div>
        </div>
      </div>
    </div>
  );
}
