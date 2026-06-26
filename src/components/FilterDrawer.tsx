/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Sliders, Check } from "lucide-react";
import { FilterState } from "../types";
import { LOCATIONS, CATEGORIES } from "../data";

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApplyFilters: (filters: FilterState) => void;
  onResetFilters: () => void;
}

export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
  onResetFilters
}: FilterDrawerProps) {
  const [localFilters, setLocalFilters] = React.useState<FilterState>({ ...filters });

  React.useEffect(() => {
    if (isOpen) {
      setLocalFilters({ ...filters });
    }
  }, [isOpen, filters]);

  if (!isOpen) return null;

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    onResetFilters();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Sheet panel */}
      <div className="relative bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col transform transition-transform duration-300 animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 sm:zoom-in-95">
        
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <Sliders className="w-4.5 h-4.5 text-blue-600" />
            <h3 className="font-bold text-gray-800 text-base">Filter Feeds</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="px-5 py-5 overflow-y-auto space-y-5 flex-1">
          {/* Budget Range Section */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Budget Range (₦)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-gray-400">Min Budget</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 font-bold text-xs">₦</span>
                  <input
                    type="number"
                    value={localFilters.minBudget}
                    onChange={(e) => setLocalFilters({ ...localFilters, minBudget: Number(e.target.value) })}
                    className="w-full pl-7 pr-3 py-1.5 text-sm bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] text-gray-400">Max Budget</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 font-bold text-xs">₦</span>
                  <input
                    type="number"
                    value={localFilters.maxBudget}
                    onChange={(e) => setLocalFilters({ ...localFilters, maxBudget: Number(e.target.value) })}
                    className="w-full pl-7 pr-3 py-1.5 text-sm bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
            {/* Quick Presets */}
            <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1 scrollbar-none">
              {[500, 1000, 1500, 2500, 5000].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setLocalFilters({ ...localFilters, maxBudget: preset })}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-all shrink-0 ${
                    localFilters.maxBudget === preset
                      ? "bg-blue-600 text-white border-blue-600 font-bold"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  Up to ₦{preset}
                </button>
              ))}
            </div>
          </div>

          {/* Location Section */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Location / Region
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setLocalFilters({ ...localFilters, location: "" })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  localFilters.location === ""
                    ? "bg-blue-50 text-blue-700 border-blue-200 font-semibold"
                    : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50"
                }`}
              >
                All Regions
              </button>
              {LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocalFilters({ ...localFilters, location: loc })}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    localFilters.location === loc
                      ? "bg-blue-50 text-blue-700 border-blue-200 font-semibold"
                      : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Category Section */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
              Category
            </label>
            <select
              value={localFilters.category}
              onChange={(e) => setLocalFilters({ ...localFilters, category: e.target.value })}
              className="w-full p-2.5 text-xs bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-700 font-medium"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat === "All" ? "" : cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Verified Employers Only */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <div>
              <p className="text-xs font-bold text-gray-700">Verified Gigs Only</p>
              <p className="text-[10px] text-gray-400">Only show jobs from verified clients</p>
            </div>
            <button
              onClick={() => setLocalFilters({ ...localFilters, isVerifiedOnly: !localFilters.isVerifiedOnly })}
              className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                localFilters.isVerifiedOnly ? "bg-blue-600" : "bg-gray-200"
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                  localFilters.isVerifiedOnly ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex gap-3">
          <button
            onClick={handleReset}
            className="flex-1 py-2.5 text-xs font-bold text-gray-500 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 hover:text-gray-700 transition-colors"
          >
            Reset Filters
          </button>
          <button
            onClick={handleApply}
            className="flex-1 py-2.5 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all shadow-md shadow-blue-500/20"
          >
            Apply Filters
          </button>
        </div>

      </div>
    </div>
  );
}
