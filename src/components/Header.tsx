/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Search, Mic, Scan, LogOut, User, Briefcase, Award } from "lucide-react";
import { motion } from "motion/react";

interface HeaderProps {
  activeTab: "jobs" | "services";
  onTabChange: (tab: "jobs" | "services") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  userBalance: number;
}

export default function Header({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  userBalance
}: HeaderProps) {
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  return (
    <header className="bg-white border-b border-gray-100 pt-3 pb-0 sticky top-0 z-20 shadow-sm">
      {/* Top Search & Profile Row */}
      <div className="px-4 flex items-center gap-3">
        {/* User Profile Avatar with dropdown */}
        <div className="relative">
          <button
            id="profile-avatar-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer overflow-hidden border border-gray-200"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
              alt="User profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-40 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="px-4 py-2 border-b border-gray-50 pb-3">
                  <p className="font-bold text-gray-800 text-sm">Tayo Adeniyi</p>
                  <p className="text-xs text-gray-500">tayo@surulere.dev</p>
                  <div className="mt-2.5 flex items-center justify-between bg-blue-50/50 px-2.5 py-1.5 rounded-lg border border-blue-100/50">
                    <span className="text-xs text-blue-700 font-semibold">Wallet Balance</span>
                    <span className="text-sm font-black text-blue-800">₦{userBalance.toLocaleString()}</span>
                  </div>
                </div>
                <div className="p-1.5 space-y-0.5">
                  <div className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                    <span>My Profile & Skills</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                    <span>My Bids Tracker</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <Award className="w-3.5 h-3.5 text-gray-400" />
                    <span>Verification Badge</span>
                  </div>
                </div>
                <div className="border-t border-gray-50 mt-2 pt-2 px-1.5">
                  <div className="flex items-center gap-2 px-3 py-2 text-xs text-red-600 rounded-lg hover:bg-red-50 cursor-pointer">
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Search Input Bar */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            id="job-search-input"
            type="text"
            placeholder={activeTab === "jobs" ? "Search jobs" : "Search services"}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-10 py-2.5 bg-[#f3f4f6] text-[14px] text-gray-800 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 placeholder-gray-500 font-medium transition-all"
          />
          <button
            id="mic-search-btn"
            className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-blue-600 transition-colors"
            title="Voice search"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs Navigation ("Jobs" | "Services") */}
      <div className="mt-4 flex border-t border-gray-100">
        {/* Jobs Tab */}
        <button
          id="tab-jobs"
          onClick={() => onTabChange("jobs")}
          className="flex-1 py-3 text-center text-[15px] font-bold relative transition-colors"
        >
          <span className={activeTab === "jobs" ? "text-blue-600" : "text-gray-500"}>
            Jobs
          </span>
          {activeTab === "jobs" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-[25%] right-[25%] h-1 bg-blue-600 rounded-full"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </button>

        {/* Separator Pipe in screen Center */}
        <div className="w-[1px] bg-gray-200 my-auto h-5" />

        {/* Services Tab */}
        <button
          id="tab-services"
          onClick={() => onTabChange("services")}
          className="flex-1 py-3 text-center text-[15px] font-bold relative transition-colors"
        >
          <span className={activeTab === "services" ? "text-blue-600" : "text-gray-500"}>
            Services
          </span>
          {activeTab === "services" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-[25%] right-[25%] h-1 bg-blue-600 rounded-full"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </button>
      </div>
    </header>
  );
}
