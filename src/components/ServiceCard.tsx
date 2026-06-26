/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, MapPin, Phone, Check, ShieldCheck } from "lucide-react";
import { Service } from "../types";

interface ServiceCardProps {
  key?: React.Key;
  service: Service;
  onBookService?: (service: Service) => void;
}

export default function ServiceCard({ service, onBookService }: ServiceCardProps) {
  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showPhone) {
      navigator.clipboard.writeText(service.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      setShowPhone(true);
    }
  };

  return (
    <div
      id={`service-card-${service.id}`}
      className="p-4 bg-white border-b border-gray-100 hover:bg-slate-50/50 transition-all duration-200 relative"
    >
      <div className="flex gap-3.5 items-start">
        {/* Profile Avatar & Badge */}
        <div className="relative shrink-0">
          <div className={`w-11 h-11 rounded-full ${service.avatarColor} text-white font-black flex items-center justify-center text-sm shadow-sm`}>
            {service.providerName.split(" ").map(n => n.charAt(0)).join("")}
          </div>
          <span className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full border border-white" title="Verified Professional">
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          {/* Row 1: Name & Rating */}
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-extrabold text-gray-800 text-[14px] truncate">{service.providerName}</h4>
            <div className="flex items-center gap-0.5 bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded text-[11px] font-bold shrink-0">
              <Star className="w-3 h-3 fill-amber-500 stroke-amber-600" />
              <span>{service.rating.toFixed(1)}</span>
              <span className="text-gray-400 font-medium text-[10px]">({service.reviewCount})</span>
            </div>
          </div>

          {/* Row 2: Title */}
          <h5 className="font-bold text-blue-600 text-[13px] mt-0.5">{service.title}</h5>

          {/* Row 3: Description */}
          <p className="text-xs text-gray-500 leading-relaxed mt-1 font-medium line-clamp-2">
            {service.description}
          </p>

          {/* Row 4: Meta info */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-2.5 text-[11px] text-gray-500 font-semibold">
            {/* Tag / Category */}
            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
              {service.jobType}
            </span>

            <span className="text-gray-300">•</span>

            {/* Location */}
            <span className="flex items-center gap-0.5 text-gray-600">
              <MapPin className="w-3 h-3 text-gray-400" />
              <span>{service.state}, {service.city}</span>
            </span>

            <span className="text-gray-300">•</span>

            {/* Price tag */}
            <span className="text-emerald-600 font-bold">
              Starting from <span className="font-black text-[12px]">₦{service.price.toLocaleString()}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Booking / Action area */}
      <div className="mt-3.5 flex items-center justify-end gap-2 pt-3 border-t border-gray-100/50">
        {onBookService && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookService(service);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1 cursor-pointer transition-all active:scale-95"
          >
            <span>Book Service</span>
          </button>
        )}
        <button
          onClick={handleContact}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
            showPhone
              ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
          }`}
        >
          {showPhone ? (
            <>
              <Phone className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px] select-all">{service.phone}</span>
              {copied ? (
                <Check className="w-3 h-3 text-emerald-600 ml-1" />
              ) : (
                <span className="text-[9px] text-gray-400 ml-1">(Copy)</span>
              )}
            </>
          ) : (
            <>
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Provider</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
