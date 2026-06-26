/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Job, Service } from "./types";

export const INITIAL_JOBS: Job[] = [
  {
    id: "job-food-amala",
    title: "Need 5 wraps of hot Amala, Egusi Soup with 5 thick pieces of Goat Meat delivered immediately!",
    description: "I am seriously craving 5 wraps of premium hot Amala and rich Egusi soup with 5 goat meats. Must be purchased from a clean local spot (like Amala Shitta or similar highly-rated joint) and delivered piping hot to my residence in Surulere. The budget of ₦6,500 covers the food cost + your cooking/delivery service charge. Bidders: please pitch how quickly you can deliver!",
    boldPhrase: "Amala & Egusi",
    timestampText: "04:34 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-amber-600",
    isOnline: true,
    bidsCount: 5,
    location: "Surulere",
    budget: 6500,
    isVerified: true,
    category: "Food & Cooking",
    clientName: "Tayo Adeniyi",
    clientRating: 4.9,
    expiresAt: Date.now() + 1 * 3600 * 1000 + 15 * 60 * 1000, // 1 hour 15 mins remaining
    clientStats: {
      completedGigs: 42,
      activeGigs: 1,
      totalSpent: 185000,
      responseTime: "98% in < 10 mins"
    },
    clientReviews: [
      { id: "r-am-1", author: "Tolani S.", rating: 5, comment: "Tayo is incredibly polite. He paid as soon as I walked through the door. High-value client!", date: "22/06/2026" },
      { id: "r-am-2", author: "Bassey E.", rating: 5, comment: "Smooth transaction. Clear directions and constant feedback. 10/10.", date: "15/06/2026" }
    ]
  },
  {
    id: "job-laundry-yaba",
    title: "Urgent: Need someone for cloth washing and ironing of 15 corporate shirts.",
    description: "Looking for an efficient laundry assistant within Yaba vicinity to wash, dry, and iron 15 white corporate shirts. You can either pick them up and wash at your end, or use the washing machine at my flat. High hygiene and neat folding are absolute prerequisites.",
    boldPhrase: "Cloth washing",
    timestampText: "04:22 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-cyan-500",
    isOnline: true,
    bidsCount: 8,
    location: "Yaba",
    budget: 3500,
    isVerified: false,
    category: "Laundry & Errands",
    clientName: "Amina Alao",
    clientRating: 4.6,
    expiresAt: Date.now() + 3 * 3600 * 1000 + 40 * 60 * 1000, // 3 hours 40 mins remaining
    clientStats: {
      completedGigs: 18,
      activeGigs: 3,
      totalSpent: 52000,
      responseTime: "90% in < 30 mins"
    },
    clientReviews: [
      { id: "r-la-1", author: "David U.", rating: 4, comment: "Pleasant lady. Provided all detergents. Ironing table was a bit shaky but otherwise great experience.", date: "20/06/2026" }
    ]
  },
  {
    id: "job-house-cleaning-lekki",
    title: "Full deep house cleaning gig for a standard 3-bedroom flat in Lekki.",
    description: "Looking for 1 or 2 professional cleaners to carry out deep cleaning of my 3-bedroom apartment in Lekki Phase 1. Task involves wiping down kitchen cabinets, dusting vents, mopping marble floors, scrubbing bathrooms, and washing inside windows. Cleaning materials and vacuum cleaner are provided on site.",
    boldPhrase: "House cleaning",
    timestampText: "04:15 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-emerald-600",
    isOnline: true,
    bidsCount: 12,
    location: "Lekki",
    budget: 18000,
    isVerified: true,
    category: "House Cleaning",
    clientName: "Stephanie N.",
    clientRating: 4.8,
    expiresAt: Date.now() + 5 * 3600 * 1000,
    clientStats: {
      completedGigs: 29,
      activeGigs: 2,
      totalSpent: 310000,
      responseTime: "95% in < 15 mins"
    },
    clientReviews: [
      { id: "r-hc-1", author: "Kunle A.", rating: 5, comment: "Stephanie has a gorgeous home and treats cleaners like family. Paid a very sweet bonus!", date: "18/06/2026" },
      { id: "r-hc-2", author: "Efe O.", rating: 4, comment: "Very detailed instruction checklist which made the job super straightforward.", date: "10/06/2026" }
    ]
  },
  {
    id: "job-mowing-ikeja",
    title: "Urgent mowing gig: Back lawn and sidewalk hedge trimming in Ikeja GRA.",
    description: "My garden is looking a bit wild. I need an experienced lawn mower to cut the grass in my back garden and trim the side hedges. Must bring your own functional petrol lawnmower and shears, as mine is faulty. Proper disposal of the cut grass is required.",
    boldPhrase: "Mowing gig",
    timestampText: "03:55 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-lime-600",
    isOnline: false,
    bidsCount: 3,
    location: "Ikeja",
    budget: 4500,
    isVerified: true,
    category: "Mowing & Gardening",
    clientName: "Otunba Adebayo",
    clientRating: 4.5,
    expiresAt: Date.now() + 6 * 3600 * 1000,
    clientStats: {
      completedGigs: 12,
      activeGigs: 0,
      totalSpent: 48000,
      responseTime: "85% in < 1 hour"
    },
    clientReviews: [
      { id: "r-mo-1", author: "Sikiru L.", rating: 5, comment: "Very straightforward elder statesman. Offered cold drinks and prompt cash payment.", date: "05/06/2026" }
    ]
  },
  {
    id: "job-painting-vi",
    title: "Living room wall and ceiling touch-up painting gig in Victoria Island.",
    description: "Looking for a neat, detailed wall painter to touch up two accent walls and the ceiling of a mini living room. I have already purchased the premium Dulux paint (White & Navy Blue). You will bring rollers, masking tape, protective sheets, and ladders. Needs to be completed in one day.",
    boldPhrase: "Painting gig",
    timestampText: "03:40 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-indigo-600",
    isOnline: true,
    bidsCount: 9,
    location: "Victoria Island",
    budget: 22000,
    isVerified: true,
    category: "Painting & Decorating",
    clientName: "Victoria I. Apartments",
    clientRating: 4.7,
    expiresAt: Date.now() + 8 * 3600 * 1000,
    clientStats: {
      completedGigs: 64,
      activeGigs: 4,
      totalSpent: 1420000,
      responseTime: "99% in < 5 mins"
    },
    clientReviews: [
      { id: "r-pa-1", author: "Okey Creative", rating: 5, comment: "Corporate client, very organized. Direct bank transfer done immediately upon review.", date: "24/06/2026" },
      { id: "r-pa-2", author: "Femi Brush", rating: 4, comment: "Very tidy workspace instructions. Recommended!", date: "14/06/2026" }
    ]
  },
  {
    id: "job-errand-sweet-spot-1",
    title: "Need someone to pick up groceries at Spar and deliver to flat in Surulere.",
    description: "I need a quick runner to go to Spar (Surulere Mall), purchase 5 specific grocery items (I'll send the list: bread, eggs, milk, detergent, butter), and bring them to my flat on Adeniran Ogunsanya. Budget is ₦2,200 for your service charge (grocery money will be sent separately via bank transfer beforehand!).",
    boldPhrase: "Spar groceries",
    timestampText: "03:12 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-rose-500",
    isOnline: true,
    bidsCount: 6,
    location: "Surulere",
    budget: 2200, // In the requested N1000 - N2500 range!
    isVerified: true,
    category: "Laundry & Errands",
    clientName: "Tunde Bakare",
    clientRating: 4.9,
    expiresAt: Date.now() + 10 * 3600 * 1000,
    clientStats: {
      completedGigs: 105,
      activeGigs: 2,
      totalSpent: 450000,
      responseTime: "100% in < 5 mins"
    },
    clientReviews: [
      { id: "r-err-1", author: "Abiola J.", rating: 5, comment: "Tunde is a legendary client on this app. Super fast transfer of cash, very clear list.", date: "24/06/2026" },
      { id: "r-err-2", author: "Sadiq W.", rating: 5, comment: "Highly recommended. Always tip if you deliver fast!", date: "19/06/2026" }
    ]
  },
  {
    id: "job-errand-sweet-spot-2",
    title: "Urgent medicine pick-up from local pharmacy in Yaba and quick drop-off.",
    description: "Need someone currently in Yaba to run to Medplus pharmacy on Herbert Macaulay way, buy 2 packs of pain relief tablets (pre-paid on my phone), and bring them immediately to my hostel at UNILAG. This is urgent. Pay is ₦1,500.",
    boldPhrase: "Medicine pick-up",
    timestampText: "03:00 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-sky-600",
    isOnline: true,
    bidsCount: 4,
    location: "Yaba",
    budget: 1500, // In the requested N1000 - N2500 range!
    isVerified: false,
    category: "Laundry & Errands",
    clientName: "Chioma N.",
    clientRating: 4.4,
    expiresAt: Date.now() + 2 * 3600 * 1000,
    clientStats: {
      completedGigs: 6,
      activeGigs: 1,
      totalSpent: 12000,
      responseTime: "80% in < 15 mins"
    },
    clientReviews: [
      { id: "r-chi-1", author: "Ibrahim T.", rating: 5, comment: "Fast and easy. Chioma was waiting outside for the delivery.", date: "18/06/2026" }
    ]
  },
  {
    id: "job-mowing-sweet-spot-3",
    title: "Small compound weeding / clearing gig in Lekki Phase 2.",
    description: "Very small backyard has some overgrown stubborn weeds. Need someone with a handheld sickle/cutlass to clear them and pack them into trash bags. Takes less than an hour. Paying ₦2,500.",
    boldPhrase: "compound weeding",
    timestampText: "02:30 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-emerald-500",
    isOnline: false,
    bidsCount: 2,
    location: "Lekki",
    budget: 2500, // In the requested N1000 - N2500 range!
    isVerified: true,
    category: "Mowing & Gardening",
    clientName: "Zainab Yusuf",
    clientRating: 4.8,
    expiresAt: Date.now() + 11 * 3600 * 1000,
    clientStats: {
      completedGigs: 31,
      activeGigs: 1,
      totalSpent: 124000,
      responseTime: "96% in < 20 mins"
    },
    clientReviews: [
      { id: "r-za-1", author: "Peter P.", rating: 5, comment: "Zainab is wonderful! Friendly attitude and prompt approval.", date: "21/06/2026" }
    ]
  },
  {
    id: "job-errand-sweet-spot-4",
    title: "Deliver documents from Ikeja Allen Avenue to bank in Maryland.",
    description: "Need a dispatch or bike runner to collect a small envelope containing official corporate documents from Allen Ave and deliver it to Access Bank in Maryland. Safe handling is paramount. Pay is ₦1,800.",
    boldPhrase: "Deliver documents",
    timestampText: "01:45 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-teal-500",
    isOnline: true,
    bidsCount: 5,
    location: "Ikeja",
    budget: 1800, // In the requested N1000 - N2500 range!
    isVerified: true,
    category: "Laundry & Errands",
    clientName: "Oakwood Consults",
    clientRating: 5.0,
    expiresAt: Date.now() + 4 * 3600 * 1000,
    clientStats: {
      completedGigs: 15,
      activeGigs: 0,
      totalSpent: 45000,
      responseTime: "100% in < 5 mins"
    },
    clientReviews: [
      { id: "r-oak-1", author: "Sunny Rider", rating: 5, comment: "Superb organization. Handed package over quickly, no delays.", date: "11/06/2026" }
    ]
  },
  {
    id: "job-house-cleaning-sweet-spot-5",
    title: "Washing of kitchen sink utensils and deep gas stove scrub.",
    description: "I hosted some friends and have a mountain of pots and plates to wash, plus my gas cooker needs a deep grease scrub. Fast 1-hour job for a neat domestic assistant. Paying ₦2,000.",
    boldPhrase: "kitchen sink utensils",
    timestampText: "12:15 PM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-purple-500",
    isOnline: true,
    bidsCount: 7,
    location: "Yaba",
    budget: 2000, // In the requested N1000 - N2500 range!
    isVerified: false,
    category: "House Cleaning",
    clientName: "Bisi Daniels",
    clientRating: 4.2,
    expiresAt: Date.now() + 5 * 3600 * 1000,
    clientStats: {
      completedGigs: 4,
      activeGigs: 0,
      totalSpent: 8500,
      responseTime: "75% in < 30 mins"
    },
    clientReviews: [
      { id: "r-bi-1", author: "Mariya A.", rating: 4, comment: "Easy task, Bisi is nice. She provided rubber gloves and sponge.", date: "09/06/2026" }
    ]
  },
  {
    id: "job-errand-sweet-spot-6",
    title: "Need someone to pick up 2 shirts from tailor in Surulere and deliver.",
    description: "Tailor at Lawanson is done with my native wears. I need you to collect them, hang them nicely so they don't crease, and deliver them to my house near Masha. Pay is ₦1,200.",
    boldPhrase: "pick up 2 shirts",
    timestampText: "11:05 AM",
    dateGroup: "Today",
    dateText: "25/06/2026",
    avatarColor: "bg-amber-500",
    isOnline: true,
    bidsCount: 3,
    location: "Surulere",
    budget: 1200, // In the requested N1000 - N2500 range!
    isVerified: false,
    category: "Laundry & Errands",
    clientName: "Folarin G.",
    clientRating: 4.6,
    expiresAt: Date.now() + 1 * 3600 * 1000 + 45 * 60 * 1000,
    clientStats: {
      completedGigs: 9,
      activeGigs: 1,
      totalSpent: 16500,
      responseTime: "88% in < 15 mins"
    },
    clientReviews: [
      { id: "r-fol-1", author: "Victor O.", rating: 5, comment: "Very quick feedback and payment. No stories.", date: "02/06/2026" }
    ]
  },
  {
    id: "job-generator-servicing",
    title: "Generator servicing gig: Elepaq 2.5KVA oil change & plug cleaning.",
    description: "My small household generator is making noise and smoking. Need an experienced mechanic to do basic servicing: change the engine oil, clean/replace the spark plug, and clean the carburetor. I'll buy the oil myself.",
    boldPhrase: "Generator servicing",
    timestampText: "Yesterday at 04:30 PM",
    dateGroup: "Earlier",
    dateText: "24/06/2026",
    avatarColor: "bg-yellow-600",
    isOnline: false,
    bidsCount: 5,
    location: "Surulere",
    budget: 3000,
    isVerified: true,
    category: "Home Repairs",
    clientName: "Pastor Benson",
    clientRating: 4.9,
    expiresAt: Date.now() + 18 * 3600 * 1000,
    clientStats: {
      completedGigs: 25,
      activeGigs: 0,
      totalSpent: 92000,
      responseTime: "95% in < 1 hour"
    },
    clientReviews: [
      { id: "r-pb-1", author: "Kabiru Fix", rating: 5, comment: "Pastor is a very honest and warm man. Always treats workers with dignity.", date: "12/06/2026" }
    ]
  },
  {
    id: "job-dog-grooming",
    title: "Need dog washing and tick powder application for 2 cute puppies.",
    description: "My two Lhasa Apso puppies need a clean warm-water wash, fur brushing, and tick powder application. They are very friendly and do not bite. Can be done in my compound garage in Lekki Phase 1.",
    boldPhrase: "dog washing",
    timestampText: "Yesterday at 02:15 PM",
    dateGroup: "Earlier",
    dateText: "24/06/2026",
    avatarColor: "bg-pink-500",
    isOnline: true,
    bidsCount: 4,
    location: "Lekki",
    budget: 5000,
    isVerified: false,
    category: "Pet Care",
    clientName: "Halima Jibril",
    clientRating: 4.7,
    expiresAt: Date.now() + 22 * 3600 * 1000,
    clientStats: {
      completedGigs: 14,
      activeGigs: 2,
      totalSpent: 88000,
      responseTime: "92% in < 20 mins"
    },
    clientReviews: [
      { id: "r-ha-1", author: "Seyi Vet", rating: 5, comment: "Beautiful dogs, great environment. Halima paid immediately.", date: "29/05/2026" }
    ]
  },
  {
    id: "job-wardrobe-assembly",
    title: "Quick gig: Assemble flat-pack Jumia cardboard/wooden bedroom wardrobe.",
    description: "I ordered a three-door flat pack wardrobe from Jumia and need an expert handyman who knows how to read instructions to assemble it neatly. Screws, wood pegs, and hinges are in the box. VI location.",
    boldPhrase: "wardrobe assembly",
    timestampText: "Yesterday at 11:20 AM",
    dateGroup: "Earlier",
    dateText: "24/06/2026",
    avatarColor: "bg-blue-500",
    isOnline: true,
    bidsCount: 11,
    location: "Victoria Island",
    budget: 8000,
    isVerified: true,
    category: "Home Repairs",
    clientName: "Emeka Obi",
    clientRating: 4.8,
    expiresAt: Date.now() + 15 * 3600 * 1000,
    clientStats: {
      completedGigs: 37,
      activeGigs: 1,
      totalSpent: 295000,
      responseTime: "97% in < 15 mins"
    },
    clientReviews: [
      { id: "r-em-1", author: "Gbenga Wood", rating: 5, comment: "Emeka provided tools and assistance when lifting the heavy top frames. Excellent client.", date: "07/06/2026" }
    ]
  },
  {
    id: "job-makeup-gig",
    title: "Make-up artist needed for quick party-guest glam session in Ikeja.",
    description: "Attending a traditional wedding (Owambe) on Saturday and need a clean, sweet make-up facebeat. Bold lips and elegant gele tieing. You can come to my salon suite in Ikeja or do it at my home.",
    boldPhrase: "Make-up artist",
    timestampText: "2 days ago at 05:10 PM",
    dateGroup: "Earlier",
    dateText: "23/06/2026",
    avatarColor: "bg-rose-600",
    isOnline: false,
    bidsCount: 8,
    location: "Ikeja",
    budget: 15000,
    isVerified: true,
    category: "Food & Cooking",
    clientName: "Princess Adeola",
    clientRating: 4.9,
    expiresAt: Date.now() + 30 * 3600 * 1000,
    clientStats: {
      completedGigs: 56,
      activeGigs: 3,
      totalSpent: 480000,
      responseTime: "99% in < 10 mins"
    },
    clientReviews: [
      { id: "r-pa-a1", author: "Titi Glamour", rating: 5, comment: "Princess Adeola is extremely sweet and classy. The session was delightful.", date: "15/06/2026" }
    ]
  },
  {
    id: "job-carwash-detailing",
    title: "Deep water-wash and interior vacuuming of 2 family SUVs in Lekki.",
    description: "Looking for a rigorous car wash helper to come wash two Toyota Prados parked in my compound. Requires tire scrubbing, exterior washing, dashboard polishing, and interior floor vacuuming. I have a water pressure hose and vacuum machine.",
    boldPhrase: "car wash helper",
    timestampText: "2 days ago at 09:45 AM",
    dateGroup: "Earlier",
    dateText: "23/06/2026",
    avatarColor: "bg-slate-700",
    isOnline: true,
    bidsCount: 6,
    location: "Lekki",
    budget: 6000,
    isVerified: true,
    category: "Laundry & Errands",
    clientName: "Engr. Mustapha",
    clientRating: 4.5,
    expiresAt: Date.now() + 28 * 3600 * 1000,
    clientStats: {
      completedGigs: 21,
      activeGigs: 0,
      totalSpent: 110000,
      responseTime: "84% in < 45 mins"
    },
    clientReviews: [
      { id: "r-mus-1", author: "Nura Wash", rating: 5, comment: "Gave me free lunch while I was scrubbing the wheels. God bless him!", date: "01/06/2026" }
    ]
  },
  {
    id: "job-ac-maintenance",
    title: "Air Conditioner split-unit servicing & gas refill in Gbagada flat.",
    description: "Looking for an expert AC technician to service two indoor and outdoor split-unit systems. One of them is not cooling properly and needs a freon gas top-up. Clean workmanship is vital.",
    boldPhrase: "Air Conditioner",
    timestampText: "3 days ago at 10:30 AM",
    dateGroup: "Earlier",
    dateText: "22/06/2026",
    avatarColor: "bg-blue-600",
    isOnline: false,
    bidsCount: 7,
    location: "Surulere", // mapped to one of the valid locations
    budget: 10000,
    isVerified: true,
    category: "Home Repairs",
    clientName: "Mrs. Evelyn",
    clientRating: 4.7,
    expiresAt: Date.now() + 45 * 3600 * 1000,
    clientStats: {
      completedGigs: 19,
      activeGigs: 1,
      totalSpent: 135000,
      responseTime: "93% in < 20 mins"
    },
    clientReviews: [
      { id: "r-ev-1", author: "AC Master", rating: 5, comment: "Mrs. Evelyn pays promptly. Excellent communication.", date: "18/06/2026" }
    ]
  }
];

export const LOCATIONS = [
  "Surulere",
  "Yaba",
  "Ikeja",
  "Lekki",
  "Victoria Island"
];

export const CATEGORIES = [
  "All",
  "Food & Cooking",
  "Laundry & Errands",
  "House Cleaning",
  "Mowing & Gardening",
  "Painting & Decorating",
  "Home Repairs",
  "Pet Care"
];

const LOCAL_STORAGE_KEY_JOBS = "gig_marketplace_jobs_v5";
const LOCAL_STORAGE_KEY_BIDS = "gig_marketplace_bids_v5";

export function loadJobs(): Job[] {
  try {
    // Purge old local storage keys if present
    localStorage.removeItem("gig_marketplace_jobs");
    localStorage.removeItem("gig_marketplace_bids");
    
    const data = localStorage.getItem(LOCAL_STORAGE_KEY_JOBS);
    if (data) {
      const parsed = JSON.parse(data);
      const hasOldFormat = parsed.some((job: any) => job.timestampText && job.timestampText.includes("Mins"));
      if (hasOldFormat) {
        localStorage.removeItem(LOCAL_STORAGE_KEY_JOBS);
      } else {
        let updated = false;
        const renewed = parsed.map((job: any) => {
          let updatedJob = { ...job };
          if (job.id === "job-food-amala") {
            updatedJob.clientName = "Tayo Adeniyi";
          }
          if (updatedJob.expiresAt && updatedJob.expiresAt <= Date.now()) {
            while (updatedJob.expiresAt <= Date.now()) {
              updatedJob.expiresAt += 24 * 3600 * 1000;
            }
            updated = true;
          }
          return updatedJob;
        });
        if (updated) {
          saveJobs(renewed);
        }
        return renewed;
      }
    }
  } catch (e) {
    console.error("Error loading jobs from localStorage", e);
  }
  
  const renewedInitial = INITIAL_JOBS.map(job => {
    let updatedJob = { ...job };
    if (job.id === "job-food-amala") {
      updatedJob.clientName = "Tayo Adeniyi";
    }
    if (updatedJob.expiresAt && updatedJob.expiresAt <= Date.now()) {
      while (updatedJob.expiresAt <= Date.now()) {
        updatedJob.expiresAt += 24 * 3600 * 1000;
      }
    }
    return updatedJob;
  });
  saveJobs(renewedInitial);
  return renewedInitial;
}

export function saveJobs(jobs: Job[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_JOBS, JSON.stringify(jobs));
  } catch (e) {
    console.error("Error saving jobs to localStorage", e);
  }
}

export function loadBids(): Record<string, any[]> {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY_BIDS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Error loading bids from localStorage", e);
  }
  return {};
}

export function saveBids(bids: Record<string, any[]>) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_BIDS, JSON.stringify(bids));
  } catch (e) {
    console.error("Error saving bids to localStorage", e);
  }
}

export const INITIAL_SERVICES: Service[] = [
  {
    id: "ser-1",
    providerName: "Baba Tunde",
    avatarColor: "bg-blue-600",
    rating: 4.9,
    reviewCount: 34,
    title: "Premium Laundry & Crisp Pressing",
    description: "I provide standard and professional laundry washing, starching, and crisp iron pressing for corporate wear, native attire, and heavy agbadas. 24-hour turnaround guaranteed.",
    state: "Lagos",
    city: "Surulere",
    price: 3500,
    jobType: "Laundry",
    phone: "+234 803 111 2222"
  },
  {
    id: "ser-2",
    providerName: "Chijioke AC Expert",
    avatarColor: "bg-teal-600",
    rating: 4.8,
    reviewCount: 21,
    title: "Expert Split AC Repair & Servicing",
    description: "Diagnostic testing, deep filter cleaning, leak patching, and premium freon gas refills. Over 5 years of certified technician experience in Abuja.",
    state: "Abuja",
    city: "Wuse",
    price: 6000,
    jobType: "Repairs",
    phone: "+234 812 333 4444"
  },
  {
    id: "ser-3",
    providerName: "Grace Cleaners",
    avatarColor: "bg-emerald-600",
    rating: 5.0,
    reviewCount: 15,
    title: "Eco-Friendly Deep House Cleaning",
    description: "Squeaky clean home sanitation and disinfection. I wash toilets, kitchen tiles, scrub marble floors, and clean cabinets. I bring my own high-grade materials.",
    state: "Rivers",
    city: "Port Harcourt",
    price: 8500,
    jobType: "Cleaning",
    phone: "+234 905 555 6666"
  },
  {
    id: "ser-4",
    providerName: "Halima's Catering",
    avatarColor: "bg-amber-600",
    rating: 4.7,
    reviewCount: 42,
    title: "Owambe Jollof & Hot Amala Catering",
    description: "Delicious Jollof rice, fried rice, and soft hot Amala setups with rich Abula soup for small home parties, corporate boardrooms, or family events.",
    state: "Oyo",
    city: "Ibadan",
    price: 15000,
    jobType: "Catering",
    phone: "+234 802 777 8888"
  },
  {
    id: "ser-5",
    providerName: "Seyi Trims",
    avatarColor: "bg-indigo-600",
    rating: 4.9,
    reviewCount: 19,
    title: "Professional Home Barbing & Grooming",
    description: "Affordable home service haircuts, beard trim, precise styling, and premium hair dye treatment. Highly hygienic with strictly sterilized tools.",
    state: "Lagos",
    city: "Yaba",
    price: 2500,
    jobType: "Barbing",
    phone: "+234 701 999 0000"
  },
  {
    id: "ser-6",
    providerName: "Audu & Sons",
    avatarColor: "bg-lime-600",
    rating: 4.6,
    reviewCount: 12,
    title: "Compound Clearing & Lawn Mowing",
    description: "Professional backyard lawn mowing, weed pulling, hedge sculpting, and compound sweeping. I bring my own motorized petrol lawn mower.",
    state: "Abuja",
    city: "Garki",
    price: 4500,
    jobType: "Gardening",
    phone: "+234 815 222 3333"
  },
  {
    id: "ser-7",
    providerName: "Usman Paints",
    avatarColor: "bg-cyan-600",
    rating: 4.8,
    reviewCount: 28,
    title: "Modern Accent Wall Painting & Decor",
    description: "Neat wall preparation, ceiling touch-ups, emulsion coats, and precise wallpaper application. Symmetrical paint lines guaranteed without messes.",
    state: "Kano",
    city: "Fagge",
    price: 18000,
    jobType: "Painting",
    phone: "+234 809 444 5555"
  },
  {
    id: "ser-8",
    providerName: "Ngozi's Pet Care",
    avatarColor: "bg-rose-600",
    rating: 5.0,
    reviewCount: 8,
    title: "Trustworthy Dog Boarding & Walking",
    description: "Lhasa, German Shepherd, and Rottweiler walking, feeding, basic grooming, and warm bathing. Your dog stays active and happy under my watch.",
    state: "Lagos",
    city: "Lekki",
    price: 5000,
    jobType: "Pet Care",
    phone: "+234 908 666 7777"
  }
];

export const STATES = [
  "All States",
  "Lagos",
  "Abuja",
  "Rivers",
  "Oyo",
  "Kano"
];

export const CITIES_BY_STATE: Record<string, string[]> = {
  "All States": ["All Cities"],
  "Lagos": ["All Cities", "Surulere", "Yaba", "Ikeja", "Lekki", "Victoria Island"],
  "Abuja": ["All Cities", "Wuse", "Garki"],
  "Rivers": ["All Cities", "Port Harcourt"],
  "Oyo": ["All Cities", "Ibadan"],
  "Kano": ["All Cities", "Fagge"]
};

export const SERVICE_TYPES = [
  "All Types",
  "Laundry",
  "Cleaning",
  "Repairs",
  "Catering",
  "Barbing",
  "Gardening",
  "Painting",
  "Pet Care"
];

const LOCAL_STORAGE_KEY_SERVICES = "gig_marketplace_services_v5";

export function loadServices(): Service[] {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY_SERVICES);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Error loading services from localStorage", e);
  }
  return INITIAL_SERVICES;
}

export function saveServices(services: Service[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_SERVICES, JSON.stringify(services));
  } catch (e) {
    console.error("Error saving services to localStorage", e);
  }
}

