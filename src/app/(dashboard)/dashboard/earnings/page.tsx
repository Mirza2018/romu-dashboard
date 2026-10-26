"use client";

import React, { useState, useMemo } from "react";
import {
  Download,
  ChevronDown,
  Search,
  Info,
} from "lucide-react";
import { INITIAL_PAYMENTS, PaymentItem } from "@/lib/romu-data";
import { cn } from "@/lib/utils";

export default function EarningsPage() {
  const [payments] = useState<PaymentItem[]>(INITIAL_PAYMENTS);
  const [selectedMonth, setSelectedMonth] = useState("September 2026");
  const [monthDropdownOpen, setMonthDropdownOpen] = useState(false);
  const [storeFilter, setStoreFilter] = useState("all");
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchesSearch =
        p.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStore =
        storeFilter === "all" ||
        p.store.toLowerCase() === storeFilter.toLowerCase();
      return matchesSearch && matchesStore;
    });
  }, [payments, searchQuery, storeFilter]);

  const renderTypeBadge = (type: PaymentItem["type"]) => {
    switch (type) {
      case "Renewal":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EFECE6] text-[#78716C]">
            Renewal
          </span>
        );
      case "New":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EBF5EE] text-[#2D7A58] border border-[#D0EAD9]">
            <span className="size-1.5 rounded-full bg-[#2D7A58]" />
            New
          </span>
        );
      case "Refund":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FDECE7] text-[#D44333] border border-[#F7D2C7]">
            <span className="size-1.5 rounded-full bg-[#D44333]" />
            Refund
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-700">
            {type}
          </span>
        );
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-stone-400">
            Revenue / Earnings
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
            Earnings
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Payments collected by Apple and Google, after their fees.
          </p>
        </div>

        {/* Top Right Controls */}
        <div className="flex items-center gap-3">
          {/* Month Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMonthDropdownOpen(!monthDropdownOpen)}
              className="inline-flex items-center gap-2 bg-white border border-[#E2DDD5] text-stone-800 px-4 py-2 rounded-full text-xs font-semibold hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
            >
              <span>{selectedMonth}</span>
              <ChevronDown className="size-3.5 text-stone-400" />
            </button>
            {monthDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1.5 z-20">
                {["September 2026", "August 2026", "July 2026"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setSelectedMonth(m);
                      setMonthDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3.5 py-1.5 text-xs transition-colors",
                      selectedMonth === m
                        ? "bg-[#F3EFEA] font-semibold text-stone-900"
                        : "text-stone-600 hover:bg-stone-50"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export CSV button */}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 bg-white border border-[#E2DDD5] text-stone-700 px-4 py-2 rounded-full text-xs font-semibold hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
          >
            <Download className="size-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* 2. Four Metric Cards Row (Image 5) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Net earnings */}
        <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
          <span className="text-xs font-medium text-stone-500">Net earnings</span>
          <p className="text-3xl font-bold tracking-tight text-stone-900">
            €2,840
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EBF5EE] text-[#2D7A58]">
              ↑ 12% vs Aug
            </span>
            <span className="text-xs text-stone-400">After store fees</span>
          </div>
        </div>

        {/* Gross */}
        <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
          <span className="text-xs font-medium text-stone-500">Gross</span>
          <p className="text-3xl font-bold tracking-tight text-stone-900">
            €3,340
          </p>
          <p className="text-xs text-stone-400 pt-1">€500 in store fees</p>
        </div>

        {/* Payments */}
        <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
          <span className="text-xs font-medium text-stone-500">Payments</span>
          <p className="text-3xl font-bold tracking-tight text-stone-900">74</p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EBF5EE] text-[#2D7A58]">
              ↑ 9 vs Aug
            </span>
            <span className="text-xs text-stone-400">62 renewals · 12 new</span>
          </div>
        </div>

        {/* Refunds */}
        <div className="bg-white rounded-2xl border border-[#EAE5DD] p-5 shadow-2xs space-y-3">
          <span className="text-xs font-medium text-stone-500">Refunds</span>
          <p className="text-3xl font-bold tracking-tight text-stone-900">
            €119
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#F1ECE6] text-[#6E645A]">
              3 payments
            </span>
            <span className="text-xs text-stone-400 truncate">
              Issued by Apple / Google
            </span>
          </div>
        </div>
      </div>

      {/* 3. Payments Table Card */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-2xs overflow-hidden">
        {/* Table Header Controls */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0ECE5]">
          <div>
            <h2 className="text-base font-bold text-stone-900 leading-tight">
              Payments
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">September 2026</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search customer */}
            <div className="relative w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search customer"
                className="w-full bg-[#FAF8F5] border border-[#E2DDD5] rounded-full pl-9 pr-4 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#D4704B] focus:bg-white transition-colors"
              />
            </div>

            {/* All stores dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setStoreDropdownOpen(!storeDropdownOpen)}
                className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E2DDD5] rounded-full px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <span>{storeFilter === "all" ? "All stores" : storeFilter}</span>
                <ChevronDown className="size-3.5 text-stone-400" />
              </button>
              {storeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1.5 z-20">
                  {["all", "Apple", "Google"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setStoreFilter(s);
                        setStoreDropdownOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-3.5 py-1.5 text-xs capitalize transition-colors",
                        storeFilter === s
                          ? "bg-[#F3EFEA] font-semibold text-stone-900"
                          : "text-stone-600 hover:bg-stone-50"
                      )}
                    >
                      {s === "all" ? "All stores" : s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F0ECE5] text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-[#FAF8F5]/50">
                <th className="py-3 px-5 font-semibold">CUSTOMER</th>
                <th className="py-3 px-4 font-semibold">DATE</th>
                <th className="py-3 px-4 font-semibold">PLAN</th>
                <th className="py-3 px-4 font-semibold">STORE</th>
                <th className="py-3 px-4 font-semibold">TYPE</th>
                <th className="py-3 px-5 text-right font-semibold">AMOUNT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EFE9]">
              {filteredPayments.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-[#FAF8F5]/80 transition-colors group"
                >
                  {/* Customer info */}
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-[#EBDCCB] text-[#574A3D] flex items-center justify-center font-semibold text-xs shrink-0 shadow-2xs">
                        {p.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-stone-900 leading-tight">
                          {p.customer}
                        </p>
                        <p className="text-xs text-stone-400 mt-0.5">
                          {p.customerEmail}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs">
                    {p.date}
                  </td>

                  {/* Plan */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs font-medium">
                    {p.plan}
                  </td>

                  {/* Store */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs">
                    {p.store}
                  </td>

                  {/* Type badge */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {renderTypeBadge(p.type)}
                  </td>

                  {/* Amount (red if refund) */}
                  <td className="py-3.5 px-5 text-right whitespace-nowrap font-mono font-semibold text-xs">
                    <span
                      className={
                        p.isRefund ? "text-[#D44333]" : "text-stone-900"
                      }
                    >
                      {p.amount}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Summary Footer */}
        <div className="p-4 flex items-center justify-between border-t border-[#F0ECE5] text-xs">
          <span className="text-stone-400">Showing 1–6 of 74 payments</span>

          <div className="flex items-baseline gap-2">
            <span className="text-stone-500 font-medium">Net for September</span>
            <span className="text-base font-bold text-stone-900 font-mono">
              €2,840.00
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Notice Banner (Image 5) */}
      <div className="flex items-start sm:items-center gap-3 px-4 py-3 rounded-xl border border-[#F0DFD3] bg-[#FBF1EB] text-xs text-[#7A4427]">
        <Info className="size-4 shrink-0 text-[#C86843] mt-0.5 sm:mt-0" />
        <p className="leading-relaxed">
          Figures come from Apple and Google and can take up to 48 hours to appear. Payouts follow each store&apos;s own schedule.
        </p>
      </div>
    </div>
  );
}

