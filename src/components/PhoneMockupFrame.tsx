/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Signal, Wifi, Battery, Home, Bell, MessageSquare, Calendar, User } from "lucide-react";

interface PhoneMockupFrameProps {
  children: React.ReactNode;
  activeSection: "feed" | "calendar" | "messages" | "notifications" | "profile";
  onSectionChange: (section: "feed" | "calendar" | "messages" | "notifications" | "profile") => void;
  unreadMessagesCount: number;
  unreadNotificationsCount: number;
  pendingBookingsCount?: number;
}

export default function PhoneMockupFrame({
  children,
  activeSection,
  onSectionChange,
  unreadMessagesCount,
  unreadNotificationsCount,
  pendingBookingsCount = 0,
}: PhoneMockupFrameProps) {
  return (
    <div className="w-full max-w-[410px] bg-slate-900 rounded-[40px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-slate-800 relative mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      
      {/* Phone Ear Speaker and Camera Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-[26px] w-[140px] bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center gap-1.5 px-3">
        <div className="w-12 h-1 bg-slate-700 rounded-full" />
        <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700" />
      </div>

      {/* Outer Glow Reflection effect */}
      <div className="absolute -inset-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-40 rounded-[35px]" />

      {/* Screen Canvas Container */}
      <div className="bg-[#f9fafb] rounded-[28px] overflow-hidden flex flex-col h-[780px] border border-slate-950 relative">
        
        {/* Android Phone Status Bar */}
        <div className="bg-[#f9fafb] text-gray-800 text-[11px] px-5 pt-2 pb-1.5 flex justify-between items-center font-bold select-none z-20">
          <div className="flex items-center gap-1.5">
            <span>6:23</span>
            {/* Tiny app indicators */}
            <div className="flex items-center gap-1 opacity-70">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            </div>
          </div>
          
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 text-gray-800" strokeWidth={2.5} />
            <span className="text-[9px] font-black tracking-tighter">VoLTE</span>
            <Wifi className="w-3.5 h-3.5 text-gray-800" strokeWidth={2.5} />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-extrabold mr-0.5">100%</span>
              <Battery className="w-4 h-3 text-gray-800" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Main Embedded App Content */}
        <div className="flex-1 overflow-y-auto relative flex flex-col scrollbar-none">
          {children}
        </div>

        {/* Opera Mini Browser Navigation Footer */}
        <div className="bg-white border-t border-gray-100 px-5 py-3 flex justify-between items-center text-gray-600 select-none z-10 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
          
          {/* Home Feed Tab */}
          <button
            onClick={() => onSectionChange("feed")}
            className={`p-1.5 rounded-lg transition-all active:scale-90 ${
              activeSection === "feed" ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100 hover:text-blue-600"
            }`}
            title="Home Feed"
          >
            <Home className="w-5 h-5" />
          </button>

          {/* Notifications Center */}
          <button
            onClick={() => onSectionChange("notifications")}
            className={`relative p-1.5 rounded-lg transition-all active:scale-90 ${
              activeSection === "notifications" ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100 hover:text-blue-600"
            }`}
            title="Notifications Center"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-amber-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Calendar reminder/bookings tab */}
          <button
            onClick={() => onSectionChange("calendar")}
            className={`relative p-1.5 rounded-lg transition-all active:scale-90 ${
              activeSection === "calendar" ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100 hover:text-blue-600"
            }`}
            title="Calendar & Bookings"
          >
            <Calendar className="w-5 h-5" />
            {pendingBookingsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                {pendingBookingsCount}
              </span>
            )}
          </button>

          {/* Active DM Section (Contains unread messages badge) */}
          <button
            onClick={() => onSectionChange("messages")}
            className={`relative p-1.5 rounded-lg transition-all active:scale-90 ${
              activeSection === "messages" ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100 hover:text-blue-600"
            }`}
            title="Direct Messages"
          >
            <MessageSquare className="w-5 h-5" />
            {unreadMessagesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-blue-600 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                {unreadMessagesCount}
              </span>
            )}
          </button>

          {/* User Profile Circular Avatar */}
          <button
            onClick={() => onSectionChange("profile")}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90 border-2 overflow-hidden ${
              activeSection === "profile" 
                ? "border-blue-600 ring-2 ring-blue-100 bg-blue-50 text-blue-600 font-bold scale-105" 
                : "border-red-500 bg-red-500 text-white hover:bg-red-600 font-bold shadow-sm shadow-red-200"
            }`}
            title="My Profile"
          >
            <span className="text-[10px] font-bold select-none tracking-tighter">TA</span>
          </button>

        </div>

        {/* Android Home Navigation Pill */}
        <div className="bg-white py-1 flex justify-center items-center select-none">
          <div className="w-28 h-1 bg-gray-300 rounded-full" />
        </div>

      </div>
    </div>
  );
}
