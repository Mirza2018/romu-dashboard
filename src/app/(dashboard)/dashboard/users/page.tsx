"use client";

import React, { useState, useMemo } from "react";
import {
  Download,
  Search,
  ChevronDown,
  MoreHorizontal,
  X,
  Mail,
  Ban,
  Trash2,
  Info,
} from "lucide-react";
import { INITIAL_USERS, UserItem } from "@/lib/romu-data";
import { cn } from "@/lib/utils";

type StatusTab = "all" | "subscribed" | "on_trial" | "expired" | "blocked";

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>(INITIAL_USERS);
  const [statusFilter, setStatusFilter] = useState<StatusTab>("all");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [planDropdownOpen, setPlanDropdownOpen] = useState(false);
  const [joinedDropdownOpen, setJoinedDropdownOpen] = useState(false);
  const [joinedFilter, setJoinedFilter] = useState("any time");

  // Selected user for Detail Modal (Image 4)
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Filtered list
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "on_trial"
          ? u.status === "on_trial"
          : statusFilter === "expired"
          ? u.status === "expired" || u.status === "cancels"
          : u.status === statusFilter;
      const matchesPlan =
        planFilter === "all" ||
        u.plan.toLowerCase() === planFilter.toLowerCase();
      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [users, searchQuery, statusFilter, planFilter]);

  // Stat counts
  const countAll = 1284;
  const countSubscribed = 972;
  const countOnTrial = 312;
  const countExpired = 148;
  const countBlocked = 3;

  const renderStatusBadge = (status: UserItem["status"], label: string) => {
    switch (status) {
      case "subscribed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EBF5EE] text-[#2D7A58] border border-[#D0EAD9]">
            <span className="size-1.5 rounded-full bg-[#2D7A58]" />
            {label}
          </span>
        );
      case "on_trial":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FDF6E3] text-[#A06C1C] border border-[#F6E6BC]">
            <span className="size-1.5 rounded-full bg-[#DEB065]" />
            {label}
          </span>
        );
      case "cancels":
      case "expired":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EFECE6] text-[#78716C] border border-[#E3DDD3]">
            <span className="size-1.5 rounded-full bg-[#8C857B]" />
            {label}
          </span>
        );
      case "blocked":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FDECE7] text-[#D44333] border border-[#F7D2C7]">
            <span className="size-1.5 rounded-full bg-[#D44333]" />
            {label}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-700">
            {label}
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
            People / Users
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-stone-900 mt-0.5">
            Users
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            1,284 accounts <span className="mx-1">·</span> read-only, subscriptions are managed by Apple and Google
          </p>
        </div>

        <button
          type="button"
          onClick={() => {}}
          className="inline-flex items-center gap-1.5 bg-white border border-[#E2DDD5] text-stone-700 px-4 py-2 rounded-full text-xs font-semibold hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer shrink-0"
        >
          <Download className="size-3.5" />
          Export CSV
        </button>
      </div>

      {/* 2. Metric Filter Cards (5 cards matching Image 2) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {/* All users */}
        <div
          onClick={() => setStatusFilter("all")}
          className={cn(
            "bg-white rounded-2xl border p-4.5 cursor-pointer transition-all shadow-2xs",
            statusFilter === "all"
              ? "border-stone-900 ring-1 ring-stone-900"
              : "border-[#EAE5DD] hover:border-stone-400"
          )}
        >
          <p className="text-xs font-semibold text-stone-700">All users</p>
          <p className="text-2xl font-bold tracking-tight text-stone-900 mt-1.5">
            {countAll.toLocaleString()}
          </p>
        </div>

        {/* Subscribed */}
        <div
          onClick={() => setStatusFilter("subscribed")}
          className={cn(
            "bg-white rounded-2xl border p-4.5 cursor-pointer transition-all shadow-2xs",
            statusFilter === "subscribed"
              ? "border-stone-900 ring-1 ring-stone-900"
              : "border-[#EAE5DD] hover:border-stone-400"
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#2D7A58]" />
            <p className="text-xs font-semibold text-stone-700">Subscribed</p>
          </div>
          <p className="text-2xl font-bold tracking-tight text-stone-900 mt-1.5">
            {countSubscribed.toLocaleString()}
          </p>
        </div>

        {/* On trial */}
        <div
          onClick={() => setStatusFilter("on_trial")}
          className={cn(
            "bg-white rounded-2xl border p-4.5 cursor-pointer transition-all shadow-2xs",
            statusFilter === "on_trial"
              ? "border-stone-900 ring-1 ring-stone-900"
              : "border-[#EAE5DD] hover:border-stone-400"
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#DEB065]" />
            <p className="text-xs font-semibold text-stone-700">On trial</p>
          </div>
          <p className="text-2xl font-bold tracking-tight text-stone-900 mt-1.5">
            {countOnTrial.toLocaleString()}
          </p>
        </div>

        {/* Expired */}
        <div
          onClick={() => setStatusFilter("expired")}
          className={cn(
            "bg-white rounded-2xl border p-4.5 cursor-pointer transition-all shadow-2xs",
            statusFilter === "expired"
              ? "border-stone-900 ring-1 ring-stone-900"
              : "border-[#EAE5DD] hover:border-stone-400"
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#8C857B]" />
            <p className="text-xs font-semibold text-stone-700">Expired</p>
          </div>
          <p className="text-2xl font-bold tracking-tight text-stone-900 mt-1.5">
            {countExpired.toLocaleString()}
          </p>
        </div>

        {/* Blocked */}
        <div
          onClick={() => setStatusFilter("blocked")}
          className={cn(
            "bg-white rounded-2xl border p-4.5 cursor-pointer transition-all shadow-2xs",
            statusFilter === "blocked"
              ? "border-stone-900 ring-1 ring-stone-900"
              : "border-[#EAE5DD] hover:border-stone-400"
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#D44333]" />
            <p className="text-xs font-semibold text-stone-700">Blocked</p>
          </div>
          <p className="text-2xl font-bold tracking-tight text-stone-900 mt-1.5">
            {countBlocked.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 3. Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Search & Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search by email */}
          <div className="relative w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by email"
              className="w-full bg-white border border-[#E2DDD5] rounded-full pl-9 pr-4 py-2 text-xs text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#D4704B] transition-colors shadow-2xs"
            />
          </div>

          {/* All plans dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPlanDropdownOpen(!planDropdownOpen)}
              className="inline-flex items-center gap-2 bg-white border border-[#E2DDD5] rounded-full px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
            >
              <span>{planFilter === "all" ? "All plans" : planFilter}</span>
              <ChevronDown className="size-3.5 text-stone-400" />
            </button>
            {planDropdownOpen && (
              <div className="absolute left-0 mt-2 w-36 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1.5 z-20">
                {["all", "Yearly", "Monthly", "Free trial"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPlanFilter(p);
                      setPlanDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3.5 py-1.5 text-xs capitalize transition-colors",
                      planFilter === p
                        ? "bg-[#F3EFEA] font-semibold text-stone-900"
                        : "text-stone-600 hover:bg-stone-50"
                    )}
                  >
                    {p === "all" ? "All plans" : p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Joined: any time dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setJoinedDropdownOpen(!joinedDropdownOpen)}
              className="inline-flex items-center gap-2 bg-white border border-[#E2DDD5] rounded-full px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors shadow-2xs cursor-pointer"
            >
              <span>Joined: {joinedFilter}</span>
              <ChevronDown className="size-3.5 text-stone-400" />
            </button>
            {joinedDropdownOpen && (
              <div className="absolute left-0 mt-2 w-40 bg-white border border-[#EAE5DD] rounded-xl shadow-lg py-1.5 z-20">
                {["any time", "last 30 days", "last 90 days", "this year"].map(
                  (j) => (
                    <button
                      key={j}
                      type="button"
                      onClick={() => {
                        setJoinedFilter(j);
                        setJoinedDropdownOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-3.5 py-1.5 text-xs capitalize transition-colors",
                        joinedFilter === j
                          ? "bg-[#F3EFEA] font-semibold text-stone-900"
                          : "text-stone-600 hover:bg-stone-50"
                      )}
                    >
                      {j}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right count */}
        <span className="text-xs text-stone-400">
          Showing {filteredUsers.length} of {countAll.toLocaleString()}
        </span>
      </div>

      {/* 4. Users Table */}
      <div className="bg-white rounded-2xl border border-[#EAE5DD] shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F0ECE5] text-[11px] font-semibold tracking-wider text-stone-400 uppercase bg-[#FAF8F5]/50">
                <th className="py-3 px-5 font-semibold">USER</th>
                <th className="py-3 px-4 font-semibold">PLAN</th>
                <th className="py-3 px-4 font-semibold">STATUS</th>
                <th className="py-3 px-4 font-semibold">RENEWS / ENDS</th>
                <th className="py-3 px-4 font-semibold">SESSIONS</th>
                <th className="py-3 px-4 font-semibold">LAST ACTIVE</th>
                <th className="py-3 px-4 text-right font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EFE9]">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className="hover:bg-[#FAF8F5]/80 transition-colors group cursor-pointer"
                >
                  {/* User name & email with avatar initials */}
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-[#EBDCCB] text-[#574A3D] flex items-center justify-center font-semibold text-xs shrink-0 shadow-2xs">
                        {user.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-stone-900 group-hover:text-[#D4704B] transition-colors leading-tight">
                          {user.name}
                        </p>
                        <p className="text-xs text-stone-400 mt-0.5">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Plan */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs font-medium">
                    {user.plan}
                  </td>

                  {/* Status pill */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {renderStatusBadge(user.status, user.statusLabel)}
                  </td>

                  {/* Renews / Ends */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-600 text-xs">
                    {user.renewsEnds}
                  </td>

                  {/* Sessions */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-stone-800 text-xs font-semibold">
                    {user.sessions}
                  </td>

                  {/* Last active */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-xs text-stone-400">
                    {user.lastActive}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUser(user);
                      }}
                    >
                      <MoreHorizontal className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="p-4 flex items-center justify-between border-t border-[#F0ECE5] text-xs text-stone-500">
          <div>Showing 1–8 of 1,284</div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="size-7 rounded-md bg-[#22201E] text-white flex items-center justify-center font-semibold text-xs shadow-2xs cursor-pointer"
            >
              1
            </button>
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
          </div>
        </div>
      </div>

      {/* 5. User Detail Modal (Image 4) */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE5DD] shadow-2xl w-full max-w-lg p-7 space-y-6 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-full bg-[#EBDCCB] text-[#574A3D] flex items-center justify-center font-bold text-lg shrink-0 shadow-2xs">
                  {selectedUser.initials}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900 leading-tight">
                    {selectedUser.name}
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {selectedUser.email}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {renderStatusBadge(
                      selectedUser.status,
                      selectedUser.statusLabel
                    )}
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#EFECE6] text-[#78716C]">
                      {selectedUser.plan}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="size-8 rounded-full bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Section 1: SUBSCRIPTION */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                SUBSCRIPTION
              </span>
              <div className="bg-[#FAF7F2] border border-[#EAE5DD] rounded-2xl p-4.5 space-y-3.5">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 block">Plan</span>
                    <span className="font-semibold text-stone-900 mt-0.5 block">
                      {selectedUser.plan} → Yearly
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Store</span>
                    <span className="font-semibold text-stone-900 mt-0.5 block">
                      {selectedUser.store}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Trial ends</span>
                    <span className="font-semibold text-stone-900 mt-0.5 block">
                      {selectedUser.renewsEnds}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">First charge</span>
                    <span className="font-semibold text-stone-900 mt-0.5 block">
                      {selectedUser.firstCharge || "€59.99 on 2 Oct"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-[#F6F3EE] p-2.5 rounded-xl border border-stone-200/50 text-xs text-stone-600">
                  <Info className="size-4 shrink-0 text-stone-400" />
                  <span>
                    Plans can only be changed by the user in their App Store account.
                  </span>
                </div>
              </div>
            </div>

            {/* Section 2: ACTIVITY */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                ACTIVITY
              </span>
              {/* 4 Stat Boxes */}
              <div className="grid grid-cols-4 gap-2.5">
                <div className="bg-[#FAF8F5] border border-[#EAE5DD] rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-stone-900">
                    {selectedUser.sessions}
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Sessions</p>
                </div>
                <div className="bg-[#FAF8F5] border border-[#EAE5DD] rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-stone-900">
                    {selectedUser.totalTimeMinutes || 46} min
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Total time</p>
                </div>
                <div className="bg-[#FAF8F5] border border-[#EAE5DD] rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-stone-900">
                    {selectedUser.streakDays ?? 3}
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Day streak</p>
                </div>
                <div className="bg-[#FAF8F5] border border-[#EAE5DD] rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-stone-900">
                    {selectedUser.favouritesCount ?? 2}
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Favourites</p>
                </div>
              </div>

              {/* Meta lines */}
              <div className="space-y-1.5 pt-1 text-xs text-stone-500">
                <div className="flex items-center justify-between">
                  <span>Joined</span>
                  <span className="font-medium text-stone-800">
                    {selectedUser.joinedDate}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Last active</span>
                  <span className="font-medium text-stone-800">
                    {selectedUser.lastActive}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Device</span>
                  <span className="font-medium text-stone-800">
                    {selectedUser.device || "iPhone · iOS 19.2"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Country</span>
                  <span className="font-medium text-stone-800">
                    {selectedUser.country || "Lithuania"}
                  </span>
                </div>
              </div>
            </div>

            {/* Section 3: ACCOUNT ACTIONS */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                ACCOUNT ACTIONS
              </span>
              <div className="space-y-2">
                {/* Block account */}
                <div className="flex items-center justify-between border border-[#EAE5DD] rounded-2xl p-3.5 bg-white">
                  <div className="flex items-start gap-2.5">
                    <Ban className="size-4 text-[#D44333] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-stone-900">
                        Block account
                      </p>
                      <p className="text-[11px] text-stone-400">
                        Signs them out and blocks sign-in. Billing is unaffected.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUsers((prev) =>
                        prev.map((u) =>
                          u.id === selectedUser.id
                            ? { ...u, status: "blocked", statusLabel: "Blocked" }
                            : u
                        )
                      );
                      setSelectedUser({
                        ...selectedUser,
                        status: "blocked",
                        statusLabel: "Blocked",
                      });
                    }}
                    className="px-3.5 py-1.5 rounded-full border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer shrink-0"
                  >
                    Block
                  </button>
                </div>

                {/* Delete account */}
                <div className="flex items-center justify-between border border-[#EAE5DD] rounded-2xl p-3.5 bg-white">
                  <div className="flex items-start gap-2.5">
                    <Trash2 className="size-4 text-[#E56B55] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#E56B55]">
                        Delete account &amp; data
                      </p>
                      <p className="text-[11px] text-stone-400">
                        Permanent. Removes history, favourites and progress (GDPR).
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUsers((prev) =>
                        prev.filter((u) => u.id !== selectedUser.id)
                      );
                      setSelectedUser(null);
                    }}
                    className="px-3.5 py-1.5 rounded-full border border-[#F2D8CB] text-xs font-semibold text-[#E56B55] hover:bg-[#FDECE7] transition-colors cursor-pointer shrink-0"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-[#F0ECE5] flex items-center justify-between">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E2DDD5] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <Mail className="size-3.5 text-stone-500" />
                Email user
              </button>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="px-6 py-2 rounded-full bg-[#22201E] text-white text-xs font-semibold hover:bg-[#383430] transition-colors shadow-2xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

