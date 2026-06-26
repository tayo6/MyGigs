/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Bell, MapPin, CheckCircle2, Clock, Check } from "lucide-react";
import { Job } from "../types";

const getInitials = (name: string) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) {
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  }
  return parts[0].charAt(0).toUpperCase();
};

interface JobCardProps {
  key?: string | number;
  job: Job;
  onSelect: (job: Job) => void;
  isNotified: boolean;
  onToggleNotification: (jobId: string, e: React.MouseEvent) => void;
  hasApplied: boolean;
  onExpiryAlert?: (jobTitle: string) => void;
}

export default function JobCard({
  job,
  onSelect,
  isNotified,
  onToggleNotification,
  hasApplied,
  onExpiryAlert
}: JobCardProps) {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [hasAlerted, setHasAlerted] = useState(false);

  useEffect(() => {
    const target = job.expiresAt || (Date.now() + 4 * 3600 * 1000);
    const updateTimer = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft("Expired");
        if (isNotified && !hasAlerted) {
          setHasAlerted(true);
          onExpiryAlert?.(job.title);
        }
        return;
      }
      const hrs = Math.floor(diff / (3600 * 1000));
      const mins = Math.floor((diff % (3600 * 1000)) / (60 * 1000));
      const secs = Math.floor((diff % (60 * 1000)) / 1000);
      
      const parts = [];
      if (hrs > 0) parts.push(`${hrs}h`);
      parts.push(`${mins}m`);
      parts.push(`${secs}s`);
      setTimeLeft(parts.join(" "));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [job.expiresAt, isNotified, hasAlerted, onExpiryAlert]);

  // Helper to highlight a bold phrase within the text
  const renderHighlightedTitle = () => {
    if (!job.boldPhrase || !job.title.includes(job.boldPhrase)) {
      return <span className="text-gray-800 text-[14px] leading-relaxed font-medium">{job.title}</span>;
    }

    const parts = job.title.split(job.boldPhrase);
    return (
      <span className="text-gray-800 text-[14px] leading-relaxed font-medium">
        {parts[0]}
        <strong className="font-extrabold text-black">{job.boldPhrase}</strong>
        {parts.slice(1).join(job.boldPhrase)}
      </span>
    );
  };

  return (
    <div
      id={`job-card-${job.id}`}
      onClick={() => onSelect(job)}
      className={`border-b border-gray-100 hover:bg-gray-50/70 transition-all duration-200 cursor-pointer p-4 select-none relative group ${
        job.acceptedBidId ? "bg-emerald-50/20 hover:bg-emerald-50/40" : "bg-white"
      }`}
    >
      {/* Top Info: Time, Countdown, and Bell Icon */}
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-[11px] font-semibold tracking-wide">
            {job.timestampText}
          </span>
          <span className="text-gray-300">•</span>
          <span className={`text-[11px] font-bold flex items-center gap-1 ${
            timeLeft === "Expired" ? "text-red-500" : "text-amber-600 animate-pulse"
          }`}>
            <Clock className="w-3 h-3" />
            <span>Expires: {timeLeft}</span>
          </span>
        </div>

        <button
          id={`bell-btn-${job.id}`}
          onClick={(e) => onToggleNotification(job.id, e)}
          className={`p-1.5 rounded-full transition-all duration-200 hover:bg-gray-100 ${
            isNotified ? "text-blue-600 scale-110" : "text-gray-400"
          }`}
          title="Toggle notification"
        >
          <Bell className="w-4 h-4" fill={isNotified ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Main Content Area: Avatar & Title Text */}
      <div className="flex gap-3 items-start pr-4">
        {/* Avatar with dynamic colors and online status dot */}
        <div className="relative flex-shrink-0 mt-0.5">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-sm ${job.avatarColor}`}
          >
            {getInitials(job.clientName)}
          </div>
          {job.isOnline && !job.acceptedBidId && (
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-[#4ade80]" />
          )}
        </div>

        {/* Title Content */}
        <div className="flex-1">
          {renderHighlightedTitle()}

          {/* Sub-row: Bids, Location, Budget, Verification */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2.5 text-[12px] text-gray-500 font-medium">
            {/* Blue 'B' Badge with Bid Count */}
            <div className="flex items-center gap-1 bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-[11px] font-bold">
              <span className="bg-blue-600 text-white rounded-sm w-3.5 h-3.5 flex items-center justify-center text-[9px]">
                B
              </span>
              <span>{job.bidsCount} bids</span>
            </div>

            <span className="text-gray-300">•</span>

            {/* Location */}
            <div className="flex items-center gap-0.5">
              <MapPin className="w-3 h-3 text-gray-400" />
              <span>{job.location}</span>
            </div>

            <span className="text-gray-300">•</span>

            {/* Currency and Budget */}
            <div className="flex items-center gap-1 font-bold text-emerald-600">
              <span className="bg-emerald-50 text-emerald-600 w-4 h-4 flex items-center justify-center rounded-sm text-[11px]">
                ₦
              </span>
              <span className="font-semibold text-[13px]">{job.budget.toLocaleString()}</span>
            </div>

            {/* Application Status indicator */}
            <span className="text-gray-300">•</span>
            {hasApplied ? (
              <span className="text-blue-700 font-bold text-[11px] bg-blue-100 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 stroke-[2.5px]" fill="rgba(37, 99, 235, 0.15)" />
                <span>Applied</span>
              </span>
            ) : !job.acceptedBidId ? (
              <span className="text-gray-500 font-medium text-[11px] bg-gray-50 border border-gray-200/50 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-gray-400 stroke-[2px]" />
                <span>Not Bidded</span>
              </span>
            ) : null}

            {/* Hired Status indicator */}
            {job.acceptedBidId && (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-emerald-700 font-bold text-[11px] bg-emerald-100/80 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                  Picked 🎉
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
