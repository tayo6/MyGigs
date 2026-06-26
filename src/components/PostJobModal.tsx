/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, PlusCircle, AlertCircle, Sparkles, MapPin } from "lucide-react";
import { Job } from "../types";
import { LOCATIONS, CATEGORIES } from "../data";

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostJob: (newJob: Partial<Job>) => void;
}

export default function PostJobModal({
  isOpen,
  onClose,
  onPostJob
}: PostJobModalProps) {
  const [title, setTitle] = React.useState("");
  const [boldPhrase, setBoldPhrase] = React.useState("");
  const [location, setLocation] = React.useState("Surulere");
  const [category, setCategory] = React.useState("Laundry & Errands");
  const [budget, setBudget] = React.useState<number>(1000);
  const [description, setDescription] = React.useState("");
  const [error, setError] = React.useState("");
  const [isSuccess, setIsSuccess] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setTitle("");
      setBoldPhrase("");
      setLocation("Surulere");
      setCategory("Laundry & Errands");
      setBudget(1000);
      setDescription("");
      setError("");
      setIsSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please provide a descriptive job title.");
      return;
    }
    if (!description.trim()) {
      setError("Please provide a project description.");
      return;
    }
    if (budget <= 0) {
      setError("Please enter a valid budget amount.");
      return;
    }

    onPostJob({
      title,
      boldPhrase: boldPhrase.trim() || undefined,
      location,
      category,
      budget,
      description,
      clientName: "Me (My Hub)",
      clientRating: 5.0,
      isVerified: true // The user gets a verified tag for creating posts
    });

    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Sheet Panel */}
      <div className="relative bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col transform transition-transform duration-300 animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 sm:zoom-in-95">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-gray-800 text-base">Post a New Gig</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {isSuccess ? (
            <div className="py-12 text-center space-y-3 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 animate-bounce">
                <Sparkles className="w-10 h-10" />
              </div>
              <h4 className="font-black text-gray-800 text-lg">Gig Live on the Feed!</h4>
              <p className="text-sm text-gray-500 max-w-sm">
                Your micro-task has been published. Local freelancers will be notified and can start placing bids immediately!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-xs font-medium animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Title */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600">Gig Title / Hook</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Urgent laundry washing and ironing..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-gray-800 font-medium placeholder-gray-400"
                />
              </div>

              {/* Phrase to bold */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600 flex items-center gap-1">
                  Highlight Word / Phrase
                  <span className="text-[9px] text-gray-400 font-normal">(Will be bolded in feed)</span>
                </label>
                <input
                  type="text"
                  value={boldPhrase}
                  onChange={(e) => setBoldPhrase(e.target.value)}
                  placeholder="e.g. Laundry, mowing, deep cleaning..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-gray-800 font-medium placeholder-gray-400"
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-gray-700 font-medium"
                >
                  {CATEGORIES.filter(c => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget & Location Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600">Budget (₦)</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 font-bold text-xs">₦</span>
                    <input
                      type="number"
                      required
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs font-bold text-gray-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600">Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-gray-700 font-medium"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600">Scope of Work</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail the deliverable, timeline, requirements, and instructions..."
                  className="w-full p-3.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-gray-700 font-medium placeholder-gray-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.99] transition-all shadow-md shadow-blue-500/20"
              >
                Publish Micro-Gig
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
