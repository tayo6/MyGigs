/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, MapPin, Award, Star, Clock, AlertCircle, CheckCircle2, DollarSign, Check, Zap, ThumbsUp, MessageSquare } from "lucide-react";
import { Job, Bid } from "../types";

interface BidModalProps {
  job: Job | null;
  onClose: () => void;
  onSubmitBid: (jobId: string, bidAmount: number, proposal: string) => void;
  existingBids: Bid[];
  hasApplied: boolean;
  onAcceptBid?: (jobId: string, bidId: string) => void;
}

export default function BidModal({
  job,
  onClose,
  onSubmitBid,
  existingBids,
  hasApplied,
  onAcceptBid
}: BidModalProps) {
  const [bidAmount, setBidAmount] = React.useState<number>(0);
  const [proposal, setProposal] = React.useState("");
  const [error, setError] = React.useState("");
  const [isSuccess, setIsSuccess] = React.useState(false);

  React.useEffect(() => {
    if (job) {
      setBidAmount(job.budget);
      setProposal("");
      setError("");
      setIsSuccess(false);
    }
  }, [job]);

  if (!job) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (bidAmount <= 0) {
      setError("Please enter a valid bid amount greater than zero.");
      return;
    }
    if (proposal.trim().length < 15) {
      setError("Your proposal pitch is too short! Please provide at least 15 characters describing your capability.");
      return;
    }

    onSubmitBid(job.id, bidAmount, proposal);
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const formattedRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < Math.floor(rating) ? "text-amber-500 fill-amber-500" : "text-gray-200"
        }`}
      />
    ));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Main Panel */}
      <div className="relative bg-white w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col transform transition-transform duration-300 animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 sm:zoom-in-95">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {job.category}
            </span>
            <h3 className="font-extrabold text-gray-800 text-base mt-1 truncate max-w-[280px] sm:max-w-[400px]">
              {job.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {isSuccess ? (
            <div className="py-12 text-center space-y-3 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-black text-gray-800 text-lg">Bid Submitted Successfully!</h4>
              <p className="text-sm text-gray-500 max-w-sm">
                Your proposal has been securely sent to the client. Keep an eye on your notifications!
              </p>
            </div>
          ) : (
            <>
              {/* Employer Profile & Indeed-Style Credibility Card */}
              <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs space-y-3">
                {/* Header Profile */}
                <div className="p-4 bg-slate-50/60 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {job.clientName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-gray-800">{job.clientName}</span>
                        {job.isVerified ? (
                          <span className="text-[9px] text-blue-700 font-bold bg-blue-100/70 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                            <Award className="w-2.5 h-2.5 text-blue-600" /> Verified Poster
                          </span>
                        ) : (
                          <span className="text-[9px] text-gray-500 font-bold bg-gray-100 px-1.5 py-0.2 rounded">Standard Poster</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        {formattedRating(job.clientRating)}
                        <span className="text-[10px] text-gray-400 font-bold ml-1">
                          {job.clientRating} • ({job.clientReviews?.length || 1} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-gray-500 sm:text-right sm:flex-col sm:gap-1">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400" /> Post: {job.timestampText}</span>
                  </div>
                </div>

                {/* Indeed-style Credibility Stats */}
                <div className="px-4 pb-4 grid grid-cols-4 gap-2 text-center border-b border-gray-50">
                  <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                    <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Completed</span>
                    <span className="text-xs font-black text-gray-700">{job.clientStats?.completedGigs || 4} Gigs</span>
                  </div>
                  <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                    <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Spent</span>
                    <span className="text-xs font-black text-emerald-600">₦{(job.clientStats?.totalSpent || 12000).toLocaleString()}</span>
                  </div>
                  <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                    <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Active</span>
                    <span className="text-xs font-black text-blue-600">{job.clientStats?.activeGigs ?? 1} posted</span>
                  </div>
                  <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                    <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Response</span>
                    <span className="text-xs font-black text-purple-600">{job.clientStats?.responseTime || "100% fast"}</span>
                  </div>
                </div>

                {/* Past Reviews & Comments from previous workers */}
                <div className="px-4 pb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-blue-500" /> Past Worker Feedback
                    </span>
                    <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-1.5 rounded">100% positive</span>
                  </div>
                  <div className="space-y-2 max-h-[140px] overflow-y-auto scrollbar-thin">
                    {(job.clientReviews || [
                      { id: "def-rev", author: "Bassey T.", rating: 5, comment: "Excellent client, extremely prompt with payment and instructions.", date: "24/06/2026" }
                    ]).map(rev => (
                      <div key={rev.id} className="p-2.5 bg-slate-50/60 border border-slate-100 rounded-lg text-left space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-gray-700">{rev.author}</span>
                          <span className="text-gray-400 text-[9px] font-mono">{rev.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }, (_, idx) => (
                            <Star key={idx} className={`w-2.5 h-2.5 ${idx < rev.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                          ))}
                        </div>
                        <p className="text-[10.5px] text-gray-500 italic leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project Scope / Details</h4>
                <p className="text-sm text-gray-600 leading-relaxed bg-white rounded-lg whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              {/* Bidding Summary Bar */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100/30 text-center">
                  <p className="text-[10px] font-bold text-blue-500 uppercase">Estimated Budget</p>
                  <p className="text-lg font-black text-blue-800">₦{job.budget.toLocaleString()}</p>
                </div>
                <div className="bg-purple-50/50 p-3 rounded-lg border border-purple-100/30 text-center">
                  <p className="text-[10px] font-bold text-purple-500 uppercase">Total Bids</p>
                  <p className="text-lg font-black text-purple-800">{job.bidsCount} Competitors</p>
                </div>
              </div>

              {/* Action Area: Form or Notification */}
              {hasApplied ? (
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-blue-800 text-xs">You've Already Bid on This Job!</h5>
                    <p className="text-[11px] text-blue-600/90 mt-1 leading-relaxed">
                      Your proposal is under review. You can place additional bids or edit your proposal in "My jobs" tab.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="border-t border-gray-100 pt-5 space-y-4">
                  <h4 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider">Place Your Proposal</h4>
                  
                  {error && (
                    <div className="flex items-center gap-2 bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-xs font-medium animate-shake">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-600">Your Bid Amount (₦)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400 font-bold text-sm">₦</span>
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                        className="w-full pl-8 pr-3.5 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-sm font-bold text-gray-800"
                        placeholder="Enter amount"
                      />
                    </div>
                    <p className="text-[10px] text-gray-400">Recommended client budget is ₦{job.budget}.</p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-600">Your Proposal Pitch</label>
                    <textarea
                      rows={3}
                      value={proposal}
                      onChange={(e) => setProposal(e.target.value)}
                      placeholder="Explain in 1-2 sentences why you are the best person for this task..."
                      className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-gray-700 font-medium placeholder-gray-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.99] transition-all shadow-md shadow-blue-500/20"
                  >
                    Submit Bid Proposal
                  </button>
                </form>
              )}

              {/* Competitor Bids Tab */}
              <div className="border-t border-gray-100 pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider">
                    Competitor Bid Feed ({existingBids.length})
                  </h4>
                  {job.acceptedBidId && (
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                      Gig Awarded
                    </span>
                  )}
                </div>
                {existingBids.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No competitor bids placed yet. Be the first!</p>
                ) : (
                  <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                    {existingBids.map((bid) => {
                      const isWinner = job.acceptedBidId === bid.id;
                      const isAnyWinnerSelected = !!job.acceptedBidId;
                      
                      return (
                        <div 
                          key={bid.id} 
                          className={`p-3 rounded-xl border transition-all duration-300 flex items-start justify-between gap-3 ${
                            isWinner 
                              ? "bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-400/20 shadow-sm" 
                              : isAnyWinnerSelected 
                                ? "bg-gray-50/40 border-gray-100 opacity-45 grayscale-[20%]" 
                                : "bg-slate-50/50 hover:bg-slate-50 border-slate-100"
                          }`}
                        >
                          <div className="flex gap-2.5 flex-1 min-w-0">
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${
                              isWinner ? "bg-emerald-600 text-white" : "bg-blue-100 text-blue-700"
                            }`}>
                              {bid.bidderName.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-gray-700 truncate">{bid.bidderName}</span>
                                <span className="text-xs font-black text-emerald-600 shrink-0">₦{bid.amount.toLocaleString()}</span>
                              </div>
                              <p className="text-[11px] text-gray-500 italic leading-relaxed break-words">
                                "{bid.proposal}"
                              </p>
                              <div className="flex items-center gap-2 pt-0.5">
                                <span className="text-[9px] text-gray-400">{bid.timestamp}</span>
                                {isWinner && (
                                  <span className="text-[10px] font-black text-emerald-700 flex items-center gap-0.5">
                                    • Selected & Notified 🎉
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Action Button: Pick Winner */}
                          <div className="shrink-0 pt-0.5">
                            {isWinner ? (
                              <span className="bg-emerald-500 text-white p-1 rounded-full flex items-center justify-center shadow-sm">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            ) : !isAnyWinnerSelected ? (
                              <button
                                onClick={() => onAcceptBid?.(job.id, bid.id)}
                                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded-lg transition-all shadow-xs hover:shadow-sm"
                                title="Pick this bidder as the winner"
                              >
                                Pick Bidder
                              </button>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
