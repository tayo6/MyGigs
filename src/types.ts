/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Bid {
  id: string;
  jobId: string;
  bidderName: string;
  bidderAvatar?: string;
  amount: number;
  proposal: string;
  timestamp: string;
  status?: "pending" | "accepted" | "declined";
}

export interface ClientReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ClientStats {
  completedGigs: number;
  activeGigs: number;
  totalSpent: number;
  responseTime: string; // e.g. "98% in < 1 hour"
}

export interface Job {
  id: string;
  title: string;
  description: string;
  boldPhrase?: string;
  timestampText: string; // e.g. "00:15 Mins"
  dateGroup: "Today" | "Tomorrow" | "Earlier";
  dateText: string; // e.g. "23/01/2023"
  avatarColor: string; // Tailwind bg- class or hex
  isOnline: boolean;
  bidsCount: number;
  location: string;
  budget: number;
  isVerified: boolean;
  category: string;
  clientName: string;
  clientRating: number;
  expiresAt?: number; // timestamp in milliseconds when the bid expires
  acceptedBidId?: string; // id of the bid that got hired
  clientReviews?: ClientReview[];
  clientStats?: ClientStats;
}

export interface FilterState {
  searchQuery: string;
  minBudget: number;
  maxBudget: number;
  location: string;
  category: string;
  isVerifiedOnly: boolean;
}

export interface Service {
  id: string;
  providerName: string;
  avatarColor: string;
  rating: number;
  reviewCount: number;
  title: string;
  description: string;
  state: string;
  city: string;
  price: number;
  jobType: string;
  phone: string;
}

export interface ServiceFilterState {
  state: string;
  city: string;
  maxPrice: number;
  jobType: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  providerName: string;
  avatarColor: string;
  clientName: string;
  price: number;
  date: string;
  message: string;
  status: "pending" | "accepted" | "rejected";
  timestamp: string;
}
