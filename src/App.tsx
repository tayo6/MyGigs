/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { 
  Bell, MapPin, CheckCircle2, Sliders, PlusCircle, 
  Sparkles, RefreshCw, Smartphone, Monitor, Shield, 
  HelpCircle, CreditCard, ChevronRight, Check, X, ArrowRight,
  UserCheck, Bookmark, Trash2, Award, Star, Clock, MessageSquare,
  Send, MessageCircle, Briefcase, ThumbsUp, Calendar, User
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar
} from "recharts";

import { Job, Bid, FilterState, Service, ServiceFilterState, Booking } from "./types";
import { 
  loadJobs, saveJobs, loadBids, saveBids, 
  LOCATIONS, CATEGORIES,
  loadServices, saveServices, STATES, CITIES_BY_STATE, SERVICE_TYPES
} from "./data";

import Header from "./components/Header";
import JobCard from "./components/JobCard";
import ServiceCard from "./components/ServiceCard";
import FilterDrawer from "./components/FilterDrawer";
import BidModal from "./components/BidModal";
import PostJobModal from "./components/PostJobModal";

const SEED_COMPETITOR_BIDS: Record<string, Bid[]> = {
  "job-food-amala": [
    { id: "cb-1", jobId: "job-food-amala", bidderName: "Tunde Bakare", amount: 6000, proposal: "I have a fast delivery bike in Surulere and know Shitta Amala spot very well. Can deliver within 25 minutes in a warm bag!", timestamp: "2 hours ago" },
    { id: "cb-2", jobId: "job-food-amala", bidderName: "Fatima Yusuf", amount: 6500, proposal: "I am nearby and can buy this immediately. I'll make sure they pack plenty of beef and extra soup as requested.", timestamp: "5 hours ago" }
  ],
  "job-laundry-yaba": [
    { id: "cb-3", jobId: "job-laundry-yaba", bidderName: "Chidi Okafor", amount: 3200, proposal: "Experienced cleaner based in Yaba. I will use high-quality starch and iron them with crisp lines.", timestamp: "1 hour ago" }
  ],
  "job-errand-sweet-spot-1": [
    { id: "cb-4", jobId: "job-errand-sweet-spot-1", bidderName: "Amina Bello", amount: 2000, proposal: "I am currently at Surulere Mall near the Spar entrance. Can buy all 5 items on your list and drop off in 10 mins.", timestamp: "30 mins ago" }
  ]
};

export default function App() {
  // State Initialization
  const [jobs, setJobs] = useState<Job[]>(() => loadJobs());
  const [activeTab, setActiveTab] = useState<"jobs" | "services">("jobs");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Services State
  const [services, setServices] = useState<Service[]>(() => loadServices());
  const [serviceFilters, setServiceFilters] = useState<ServiceFilterState>({
    state: "All States",
    city: "All Cities",
    maxPrice: 50000,
    jobType: "All Types"
  });
  
  // Local storage loaded bids & notifications
  const [myBids, setMyBids] = useState<Record<string, Bid[]>>(() => {
    const saved = localStorage.getItem("nairagig_my_bids");
    let parsed: Record<string, Bid[]> = {};
    if (saved) {
      try {
        parsed = JSON.parse(saved);
      } catch (e) {
        parsed = {};
      }
    }
    // Always guarantee at least one job is bidded ("job-laundry-yaba")
    if (!parsed["job-laundry-yaba"] || parsed["job-laundry-yaba"].length === 0) {
      parsed["job-laundry-yaba"] = [{
        id: "bid-default-yaba",
        jobId: "job-laundry-yaba",
        bidderName: "Tayo Adeniyi",
        amount: 3200,
        proposal: "I'm available to pick them up in Yaba and do a super clean wash & iron with neat folds.",
        timestamp: "5 hours ago"
      }];
      localStorage.setItem("nairagig_my_bids", JSON.stringify(parsed));
    }
    return parsed;
  });

  const [notifications, setNotifications] = useState<string[]>(() => {
    const saved = localStorage.getItem("nairagig_notifications");
    return saved ? JSON.parse(saved) : [];
  });

  const [userBalance, setUserBalance] = useState<number>(() => {
    const saved = localStorage.getItem("nairagig_user_balance");
    return saved ? Number(saved) : 12500; // Default ₦12,500
  });

  // Mode Selection: "mobile" emulator vs "desktop" fluid layout
  const [viewMode, setViewMode] = useState<"mobile" | "desktop">("desktop");
  
  // Modal & Filter states
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [showOperaSettings, setShowOperaSettings] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mobile Mockup Navigation and Interactive states
  const [mockupSection, setMockupSection] = useState<"feed" | "calendar" | "messages" | "notifications" | "profile">("feed");
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [typedMessage, setTypedMessage] = useState("");

  const [conversations, setConversations] = useState([
    {
      id: "chat-amina",
      name: "Amina Alao",
      avatarColor: "bg-cyan-500",
      role: "Client",
      gigTitle: "Cloth washing",
      lastMessage: "Perfect! I'll be home. Please call when you're outside. Thanks!",
      time: "10:22 AM",
      unread: true,
      messages: [
        { id: "m1", sender: "them" as const, text: "Hey Tayo, thanks for bidding on the cloth washing job!", timestamp: "10:15 AM" },
        { id: "m2", sender: "them" as const, text: "I've accepted your bid of ₦3,200. Can you pick them up today?", timestamp: "10:16 AM" },
        { id: "m3", sender: "me" as const, text: "Yes, I can come over around 4 PM to collect them.", timestamp: "10:20 AM" },
        { id: "m4", sender: "them" as const, text: "Perfect! I'll be home. Please call when you're outside. Thanks!", timestamp: "10:22 AM" }
      ]
    },
    {
      id: "chat-tunde",
      name: "Tunde Bakare",
      avatarColor: "bg-amber-600",
      role: "Bidder (Won)",
      gigTitle: "Amala & Egusi",
      lastMessage: "Done! On my way to Surulere now. Will call in 10 mins.",
      time: "02:15 PM",
      unread: false,
      messages: [
        { id: "m5", sender: "them" as const, text: "Hello boss, I'm at Amala Shitta now. They are packing the 5 wraps.", timestamp: "02:10 PM" },
        { id: "m6", sender: "me" as const, text: "Awesome, please make sure the Goat Meat is hot!", timestamp: "02:12 PM" },
        { id: "m7", sender: "them" as const, text: "Done! On my way to Surulere now. Will call in 10 mins.", timestamp: "02:15 PM" }
      ]
    }
  ]);

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("nairagig_bookings");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      {
        id: "book-1",
        serviceId: "ser-1",
        providerName: "Baba Tunde",
        avatarColor: "bg-blue-600",
        clientName: "Tayo Adeniyi",
        price: 3500,
        date: "2026-06-26", // Tomorrow
        message: "Hi, please help wash and press 10 shirts tomorrow morning.",
        status: "accepted",
        timestamp: "2 hours ago"
      },
      {
        id: "book-2",
        serviceId: "ser-3",
        providerName: "Grace Cleaners",
        avatarColor: "bg-emerald-600",
        clientName: "Tayo Adeniyi",
        price: 8500,
        date: "2026-06-28", // In 3 days
        message: "Need a partial flat deep clean on Sunday afternoon. Let me know if ₦8,500 works.",
        status: "pending",
        timestamp: "Just now"
      }
    ];
  });

  const [selectedServiceToBook, setSelectedServiceToBook] = useState<Service | null>(null);
  const [bookingPrice, setBookingPrice] = useState<number>(0);
  const [bookingDate, setBookingDate] = useState<string>("2026-06-26");
  const [bookingMessage, setBookingMessage] = useState<string>("");
  const [profileRole, setProfileRole] = useState<"seeker" | "poster">("seeker");
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("nairagig_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const [notificationsList, setNotificationsList] = useState([
    { id: "notif-1", title: "🎉 Bid Won!", desc: "Amina Alao accepted your bid of ₦3,200 for 'Cloth washing' gig.", time: "5 mins ago", type: "win" as const, unread: true },
    { id: "notif-2", title: "💰 Payment Released", desc: "₦3,200 has been credited to your wallet for laundry service.", time: "1 hour ago", type: "info" as const, unread: true },
    { id: "notif-3", title: "😞 Bid Closed", desc: "The 'House cleaning' gig in Lekki has been awarded to another bidder.", time: "3 hours ago", type: "lose" as const, unread: false },
    { id: "notif-4", title: "★ 5-Star Review Received", desc: "Chinedu O. left a review: 'Super fast delivery and polite service.'", time: "1 day ago", type: "review" as const, unread: false }
  ]);

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: "",
    minBudget: 0,
    maxBudget: 999999, // Restores showing all budget ranges by default
    location: "",
    category: "",
    isVerifiedOnly: false
  });

  // Synchronize localStorage
  useEffect(() => {
    saveJobs(jobs);
  }, [jobs]);

  // Periodically check and auto-renew expired jobs in the background every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setJobs(prevJobs => {
        let updated = false;
        const renewed = prevJobs.map(job => {
          if (job.expiresAt && job.expiresAt <= now) {
            let newExpiresAt = job.expiresAt;
            while (newExpiresAt <= now) {
              newExpiresAt += 24 * 3600 * 1000;
            }
            updated = true;
            return { ...job, expiresAt: newExpiresAt };
          }
          return job;
        });
        return updated ? renewed : prevJobs;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    saveServices(services);
  }, [services]);

  useEffect(() => {
    localStorage.setItem("nairagig_my_bids", JSON.stringify(myBids));
  }, [myBids]);

  useEffect(() => {
    localStorage.setItem("nairagig_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("nairagig_user_balance", userBalance.toString());
  }, [userBalance]);

  // Toast message controller
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle job notification bell
  const handleToggleNotification = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isNotified = notifications.includes(jobId);
    let updated: string[];
    if (isNotified) {
      updated = notifications.filter(id => id !== jobId);
      showToast("Muted notifications for this job.");
    } else {
      updated = [...notifications, jobId];
      showToast("You'll receive push alerts on bid updates!");
    }
    setNotifications(updated);
  };

  // Apply search query from header
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  // Submit new bid
  const handleApplyBid = (jobId: string, amount: number, proposalText: string) => {
    const newBid: Bid = {
      id: `bid-${Date.now()}`,
      jobId,
      bidderName: "Tayo Adeniyi",
      amount,
      proposal: proposalText,
      timestamp: "Just now"
    };

    // Update dynamic balance (deduct minor commitment fee, e.g. ₦100)
    const fee = 100;
    if (userBalance < fee) {
      showToast("Insufficient Naira wallet balance!");
      return;
    }
    setUserBalance(prev => prev - fee);

    // Save bid list
    setMyBids(prev => ({
      ...prev,
      [jobId]: [...(prev[jobId] || []), newBid]
    }));

    // Update job bidsCount count
    setJobs(prevJobs => 
      prevJobs.map(j => {
        if (j.id === jobId) {
          return { ...j, bidsCount: j.bidsCount + 1 };
        }
        return j;
      })
    );

    showToast(`Bid submitted! ₦${fee} processing fee debited.`);
  };

  // Accept/Pick a specific bid for a job
  const handleAcceptBid = (jobId: string, bidId: string) => {
    setJobs(prevJobs => {
      const updated = prevJobs.map(j => {
        if (j.id === jobId) {
          const newJob = { ...j, acceptedBidId: bidId };
          if (selectedJob && selectedJob.id === jobId) {
            setSelectedJob(newJob);
          }
          return newJob;
        }
        return j;
      });
      return updated;
    });

    const jobBids = getBidsForJob(jobId);
    const selectedBid = jobBids.find(b => b.id === bidId);
    if (selectedBid) {
      showToast(`${selectedBid.bidderName} is selected & notified! 🎉`);
    } else {
      showToast("Bid chosen and bidder notified! 🎉");
    }
  };

  // Create new gig post
  const handlePostJob = (newJobData: Partial<Job>) => {
    // Choose a nice background color based on category
    let color = "bg-blue-600";
    if (newJobData.category === "Food & Cooking") color = "bg-amber-600";
    else if (newJobData.category === "Laundry & Errands") color = "bg-cyan-500";
    else if (newJobData.category === "House Cleaning") color = "bg-emerald-600";
    else if (newJobData.category === "Mowing & Gardening") color = "bg-lime-600";
    else if (newJobData.category === "Painting & Decorating") color = "bg-indigo-600";
    else if (newJobData.category === "Home Repairs") color = "bg-orange-500";
    else if (newJobData.category === "Pet Care") color = "bg-rose-500";

    const formatTime12Hour = (date: Date) => {
      let hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      const minutesStr = minutes < 10 ? '0' + minutes : minutes;
      const hoursStr = hours < 10 ? '0' + hours : hours;
      return `${hoursStr}:${minutesStr} ${ampm}`;
    };

    const newJob: Job = {
      id: `job-${Date.now()}`,
      title: newJobData.title || "Untitled Task",
      description: newJobData.description || "",
      boldPhrase: newJobData.boldPhrase,
      timestampText: `Just now at ${formatTime12Hour(new Date())}`,
      dateGroup: "Today",
      dateText: "25/06/2026", // Current simulation date
      avatarColor: color,
      isOnline: true,
      bidsCount: 0,
      location: newJobData.location || "Surulere",
      budget: newJobData.budget || 1000,
      isVerified: true,
      category: newJobData.category || "Laundry & Errands",
      clientName: "Me (My Hub)",
      clientRating: 5.0,
      expiresAt: Date.now() + 2 * 3600 * 1000 // 2 hours countdown
    };

    setJobs(prev => [newJob, ...prev]);
    showToast("Gig posted on the feed successfully!");
  };

  // Handle gig expiry alert
  const handleExpiryAlert = (jobTitle: string) => {
    showToast(`⏰ Gig Expired: "${jobTitle}" has reached its bidding deadline!`);
  };

  // Reset or seed fresh data
  const handleResetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  // Refresh feed simulation
  const handleRefreshFeed = () => {
    showToast("Refreshing job feed...");
    // Mock randomized bids count update
    setJobs(prev => 
      prev.map(j => ({
        ...j,
        bidsCount: Math.random() > 0.6 ? j.bidsCount + 1 : j.bidsCount
      }))
    );
  };

  // Focus Search action
  const handleFocusSearch = () => {
    const input = document.getElementById("job-search-input");
    if (input) {
      input.focus();
      showToast("Type to filter jobs instantly.");
    }
  };

  // Computed / Filtered Jobs List
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // 1. Text Search query (title, description, location, category)
      const matchesSearch = 
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Budget Range Filter
      const matchesBudget = 
        job.budget >= filters.minBudget && 
        job.budget <= filters.maxBudget;

      // 3. Region Location filter
      const matchesLocation = 
        filters.location === "" || 
        job.location === filters.location;

      // 4. Category filter
      const matchesCategory = 
        filters.category === "" || 
        job.category === filters.category;

      // 5. Verification check
      const matchesVerified = 
        !filters.isVerifiedOnly || 
        job.isVerified;

      return matchesSearch && matchesBudget && matchesLocation && matchesCategory && matchesVerified;
    });
  }, [jobs, searchQuery, filters]);

  // Computed / Filtered Services List
  const filteredServices = useMemo(() => {
    return services.filter(service => {
      // 1. Text search query (providerName, title, description)
      const matchesSearch = 
        searchQuery === "" ||
        service.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. State filter
      const matchesState = 
        serviceFilters.state === "All States" || 
        service.state === serviceFilters.state;

      // 3. City filter
      const matchesCity = 
        serviceFilters.city === "All Cities" || 
        service.city === serviceFilters.city;

      // 4. Job Type filter
      const matchesJobType = 
        serviceFilters.jobType === "All Types" || 
        service.jobType === serviceFilters.jobType;

      // 5. Max Price filter
      const matchesPrice = service.price <= serviceFilters.maxPrice;

      return matchesSearch && matchesState && matchesCity && matchesJobType && matchesPrice;
    });
  }, [services, searchQuery, serviceFilters]);

  // Aggregate job elements by date group
  const groupedJobs = useMemo(() => {
    const groups: Record<string, { title: string; subtitle: string; items: Job[] }> = {
      Today: { title: "Today", subtitle: "23/01/2023", items: [] },
      Tomorrow: { title: "Tomorrow", subtitle: "24/01/2023", items: [] },
      Earlier: { title: "Earlier Posts", subtitle: "Past days", items: [] }
    };

    filteredJobs.forEach(job => {
      if (groups[job.dateGroup]) {
        groups[job.dateGroup].items.push(job);
      } else {
        groups.Earlier.items.push(job);
      }
    });

    return Object.entries(groups).filter(([_, group]) => group.items.length > 0);
  }, [filteredJobs]);

  // Retrieve current active bids list for a selected job
  const getBidsForJob = (jobId: string): Bid[] => {
    const competitors = SEED_COMPETITOR_BIDS[jobId] || [];
    const userApplied = myBids[jobId] || [];
    return [...userApplied, ...competitors];
  };

  // Count total applied bids by user
  const totalAppliedCount = useMemo(() => {
    return Object.keys(myBids).filter(key => myBids[key].length > 0).length;
  }, [myBids]);

  // Count unread DMs and Notifications
  const unreadDMsCount = useMemo(() => {
    return conversations.filter(c => c.unread).length;
  }, [conversations]);

  const unreadNotificationsCount = useMemo(() => {
    return notificationsList.filter(n => n.unread).length;
  }, [notificationsList]);

  const pendingBookingsCount = useMemo(() => {
    return bookings.filter(b => b.status === "pending").length;
  }, [bookings]);

  // Reset the Naira 0-2500 filter pill from screenshot
  const handleOpenChat = (chatId: string) => {
    setActiveChatId(chatId);
    setConversations(prev => prev.map(c => {
      if (c.id === chatId) {
        return { ...c, unread: false };
      }
      return c;
    }));
  };

  const handleSendMessage = (chatId: string) => {
    if (!typedMessage.trim()) return;
    
    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: "me" as const,
      text: typedMessage,
      timestamp: "Just now"
    };

    setConversations(prev => prev.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          lastMessage: typedMessage,
          unread: false,
          messages: [...c.messages, newMessage]
        };
      }
      return c;
    }));

    setTypedMessage("");

    // Simulate an auto-reply after 1.5 seconds
    setTimeout(() => {
      let replyText = "Alright, noted! I will update you soon.";
      if (chatId === "chat-amina") {
        replyText = "Awesome Tayo! 10 AM tomorrow is perfect. Text me when you are on your way so I can set up the machine. 👍";
      } else if (chatId === "chat-tunde") {
        replyText = "Sounds good Tayo! I am arriving in 5 minutes with the Amala and the soup fully sealed. Get ready! 🍽️";
      }

      setConversations(prev => prev.map(c => {
        if (c.id === chatId) {
          return {
            ...c,
            lastMessage: replyText,
            messages: [
              ...c.messages,
              {
                id: `reply-${Date.now()}`,
                sender: "them" as const,
                text: replyText,
                timestamp: "Just now"
              }
            ]
          };
        }
        return c;
      }));
      showToast("New message received!");
    }, 1500);
  };

  const handleOpenBookingModal = (service: Service) => {
    setSelectedServiceToBook(service);
    setBookingPrice(service.price);
    setBookingDate("2026-06-26");
    setBookingMessage(`Hi ${service.providerName.split(" ")[0]}, I'd like to book your service for some work. Let me know if you are available.`);
    
    // Switch mockup tab to feed if they aren't on it, or just keep open
    showToast(`Opening booking details for ${service.providerName}`);
  };

  const handleConfirmBooking = () => {
    if (!selectedServiceToBook) return;

    const newBookingId = `book-${Date.now()}`;
    const newBooking: Booking = {
      id: newBookingId,
      serviceId: selectedServiceToBook.id,
      providerName: selectedServiceToBook.providerName,
      avatarColor: selectedServiceToBook.avatarColor,
      clientName: "Tayo Adeniyi",
      price: bookingPrice,
      date: bookingDate,
      message: bookingMessage,
      status: "pending",
      timestamp: "Just now"
    };

    setBookings(prev => [newBooking, ...prev]);
    setSelectedServiceToBook(null);
    showToast(`Booking request sent to ${selectedServiceToBook.providerName}!`);

    // Add a pending notification
    const newNotifId = `notif-${Date.now()}`;
    setNotificationsList(prev => [
      {
        id: newNotifId,
        title: "📅 Booking Requested",
        desc: `You requested service from ${selectedServiceToBook.providerName} for ₦${bookingPrice.toLocaleString()}.`,
        time: "Just now",
        type: "info" as const,
        unread: true
      },
      ...prev
    ]);

    // Simulate Provider accepting after 4 seconds
    const providerName = selectedServiceToBook.providerName;
    const price = bookingPrice;
    const date = bookingDate;
    const serviceType = selectedServiceToBook.jobType;
    const avatarCol = selectedServiceToBook.avatarColor;

    setTimeout(() => {
      setBookings(prev => prev.map(b => {
        if (b.id === newBookingId) {
          return { ...b, status: "accepted" };
        }
        return b;
      }));

      // Notify of acceptance
      setNotificationsList(prev => [
        {
          id: `notif-acc-${Date.now()}`,
          title: "🎉 Booking Accepted!",
          desc: `${providerName} accepted your booking for ${serviceType} on ${date}!`,
          time: "Just now",
          type: "win" as const,
          unread: true
        },
        ...prev
      ]);

      // Add to conversations
      setConversations(prev => {
        const conversationId = `chat-${providerName.toLowerCase().replace(/\s+/g, "-")}`;
        const existingChat = prev.find(c => c.id === conversationId);
        
        const welcomeMsg = `Hello Tayo! Thank you for booking my '${serviceType}' service. I have accepted your request for ₦${price.toLocaleString()} on ${date}. Looking forward to working with you! Please let me know any specific instructions here.`;

        if (existingChat) {
          return prev.map(c => {
            if (c.id === conversationId) {
              return {
                ...c,
                lastMessage: welcomeMsg,
                unread: true,
                messages: [
                  ...c.messages,
                  { id: `m-book-${Date.now()}`, sender: "them" as const, text: welcomeMsg, timestamp: "Just now" }
                ]
              };
            }
            return c;
          });
        } else {
          return [
            {
              id: conversationId,
              name: providerName,
              avatarColor: avatarCol,
              role: "Service Provider" as const,
              gigTitle: serviceType,
              lastMessage: welcomeMsg,
              time: "Just now",
              unread: true,
              messages: [
                { id: `m-book-${Date.now()}`, sender: "them" as const, text: welcomeMsg, timestamp: "Just now" }
              ]
            },
            ...prev
          ];
        }
      });

      showToast(`🎉 ${providerName} accepted your booking!`);
    }, 4000);
  };

  const handleAcceptBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: "accepted" };
      }
      return b;
    }));
    showToast("Booking request accepted! Scheduled on Calendar.");
    
    // Add Notification
    setNotificationsList(prev => [
      {
        id: `notif-manual-acc-${Date.now()}`,
        title: "📅 Booking Scheduled",
        desc: "You accepted a booking request. This has been scheduled on your calendar.",
        time: "Just now",
        type: "win" as const,
        unread: true
      },
      ...prev
    ]);
  };

  const handleRejectBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: "rejected" };
      }
      return b;
    }));
    showToast("Booking request declined.");

    // Add Notification
    setNotificationsList(prev => [
      {
        id: `notif-manual-rej-${Date.now()}`,
        title: "❌ Booking Declined",
        desc: "You have declined the booking request.",
        time: "Just now",
        type: "lose" as const,
        unread: true
      },
      ...prev
    ]);
  };

  const handleMarkNotificationsAsRead = () => {
    setNotificationsList(prev => prev.map(n => ({ ...n, unread: false })));
    showToast("Notifications marked as read");
  };

  const handleRemovePill = () => {
    setFilters(prev => ({
      ...prev,
      maxBudget: 999999
    }));
    showToast("Budget restriction removed.");
  };

  // Main UI render
  return (
    <div className="min-h-screen bg-[#f3f4f6] text-gray-800 flex flex-col font-sans">
      
      {/* Top Professional App Header */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* App Branding */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setMockupSection("feed")}>
            <div>
              <h1 className="font-extrabold tracking-tight text-base sm:text-lg flex items-center gap-1.5">
                <span>MyGig</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/20 font-bold uppercase tracking-wider">Live</span>
              </h1>
              <p className="text-slate-400 text-[10px] hidden sm:block">Nigerian Micro-Gigs & Verified Services Board</p>
            </div>
          </div>

          {/* Desktop & Tablet Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-800/60 p-1 rounded-xl border border-slate-700/50">
            <button
              onClick={() => setMockupSection("feed")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                mockupSection === "feed" 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Feed</span>
            </button>

            <button
              onClick={() => setMockupSection("calendar")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all relative ${
                mockupSection === "calendar" 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Calendar</span>
              {pendingBookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center border border-slate-900 animate-pulse">
                  {pendingBookingsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("messages")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all relative ${
                mockupSection === "messages" 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Messages</span>
              {unreadDMsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-blue-500 text-white text-[9px] font-black flex items-center justify-center border border-slate-900 animate-pulse">
                  {unreadDMsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("notifications")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all relative ${
                mockupSection === "notifications" 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Notifications</span>
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-500 text-white text-[9px] font-black flex items-center justify-center border border-slate-900 animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("profile")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                mockupSection === "profile" 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>
          </nav>

          {/* Right actions: Wallet & Post Gig Button */}
          <div className="flex items-center gap-2.5">
            <div 
              onClick={() => setMockupSection("profile")}
              className="bg-slate-800 hover:bg-slate-700/80 border border-slate-700 px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer select-none transition-all"
            >
              <CreditCard className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] text-slate-400 uppercase font-black hidden sm:inline">Balance:</span>
              <span className="text-xs font-black text-emerald-400">₦{userBalance.toLocaleString()}</span>
            </div>

            <button
              onClick={() => setIsPostOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-700/10 active:scale-[0.98] flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Post Gig</span>
            </button>

            {/* Mini Profile Avatar */}
            <button
              onClick={() => setMockupSection("profile")}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all border-2 overflow-hidden ${
                mockupSection === "profile" 
                  ? "border-blue-500 ring-2 ring-blue-500/30" 
                  : "border-slate-700 hover:border-slate-500"
              }`}
            >
              <span className="text-[10px] font-black text-slate-300">TA</span>
            </button>
          </div>
        </div>
      </header>

      {/* Floating Success Toasts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900 border border-slate-700 text-white text-xs font-bold py-3 px-5 rounded-full shadow-2xl flex items-center gap-2.5 max-w-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Layout Stage */}
      <main className="flex-1 p-0 md:p-8 flex items-center justify-center max-w-7xl mx-auto w-full">
        
        {/* MOBILE VIEW (Only visible on screens < md) */}
        <div className="w-full md:hidden flex flex-col min-h-screen pb-16 bg-slate-50">
          <div className="flex-1 overflow-y-auto flex flex-col relative bg-white">
            {mockupSection === "feed" && (
                <>
                  {/* Header inside phone mockup */}
                  <Header 
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    userBalance={userBalance}
                  />

                  {/* Informative distinction bar */}
                  <div className="bg-slate-900 px-3.5 py-1.5 flex items-center justify-between gap-2 border-b border-slate-800 shrink-0 select-none">
                    <span className="text-[9px] font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                      {activeTab === "jobs" ? (
                        <>
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                          <span>Quick Gigs (Expires &lt; 24h)</span>
                        </>
                      ) : (
                        <>
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400" />
                          <span>Scheduled Services Hub</span>
                        </>
                      )}
                    </span>
                    <span className="text-[8px] text-slate-400 font-semibold italic">
                      {activeTab === "jobs" ? "Submit quick bids" : "Synced with Calendar"}
                    </span>
                  </div>

              {/* Mobile Quick Price-Range / Services Filter Strip */}
              {activeTab === "services" ? (
                <div className="bg-slate-50 border-b border-gray-100 p-3 flex flex-col gap-2 shrink-0 select-none">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">State:</label>
                      <select
                        value={serviceFilters.state}
                        onChange={(e) => {
                          const stateVal = e.target.value;
                          setServiceFilters(prev => ({ 
                            ...prev, 
                            state: stateVal,
                            city: "All Cities"
                          }));
                        }}
                        className="bg-white border border-gray-200 text-[10px] rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {STATES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">City:</label>
                      <select
                        value={serviceFilters.city}
                        onChange={(e) => {
                          setServiceFilters(prev => ({ ...prev, city: e.target.value }));
                        }}
                        className="bg-white border border-gray-200 text-[10px] rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {(CITIES_BY_STATE[serviceFilters.state] || ["All Cities"]).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-0.5">
                      <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Job Type:</label>
                      <select
                        value={serviceFilters.jobType}
                        onChange={(e) => {
                          setServiceFilters(prev => ({ ...prev, jobType: e.target.value }));
                        }}
                        className="bg-white border border-gray-200 text-[10px] rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {SERVICE_TYPES.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Max Price (₦):</label>
                      <input
                        type="number"
                        placeholder="Max"
                        value={serviceFilters.maxPrice === 50000 ? "" : serviceFilters.maxPrice}
                        onChange={(e) => {
                          const val = e.target.value === "" ? 50000 : Number(e.target.value);
                          setServiceFilters(prev => ({ ...prev, maxPrice: val }));
                        }}
                        className="bg-white border border-gray-200 text-[10px] rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white px-4 py-2 border-b border-gray-100 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none shrink-0">
                  <span className="text-[10px] uppercase font-bold text-gray-400 shrink-0">Budget (₦):</span>
                  <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1">
                    {/* Min input */}
                    <div className="relative flex items-center w-16">
                      <span className="absolute left-1 text-[10px] font-bold text-gray-400">₦</span>
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minBudget === 0 ? "" : filters.minBudget}
                        onChange={(e) => {
                          const val = e.target.value === "" ? 0 : Number(e.target.value);
                          setFilters(prev => ({ ...prev, minBudget: val }));
                        }}
                        className="w-full pl-3.5 pr-1 py-1 text-[11px] bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-800"
                      />
                    </div>
                    <span className="text-gray-300 text-[10px] font-bold">-</span>
                    {/* Max input */}
                    <div className="relative flex items-center w-20">
                      <span className="absolute left-1 text-[10px] font-bold text-gray-400">₦</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxBudget === 999999 ? "" : filters.maxBudget}
                        onChange={(e) => {
                          const val = e.target.value === "" ? 999999 : Number(e.target.value);
                          setFilters(prev => ({ ...prev, maxBudget: val }));
                        }}
                        className="w-full pl-3.5 pr-1 py-1 text-[11px] bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-800"
                      />
                    </div>

                    <button
                      onClick={() => {
                        const isActive = filters.isVerifiedOnly;
                        setFilters(prev => ({ ...prev, isVerifiedOnly: !isActive }));
                        showToast(isActive ? "Cleared verification filter" : "Verified Clients Only");
                      }}
                      className={`text-[11px] px-2 py-1 rounded-md border transition-all shrink-0 flex items-center gap-1 font-bold ${
                        filters.isVerifiedOnly
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                          : "bg-emerald-50/50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      <span>Verified ✓</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Feed List or Empty State */}
              <div className="flex-1 overflow-y-auto">
                {activeTab === "services" ? (
                  filteredServices.length === 0 ? (
                    <div className="py-24 px-6 text-center space-y-3">
                      <div className="text-gray-300 flex justify-center"><UserCheck className="w-12 h-12 stroke-1" /></div>
                      <p className="font-bold text-gray-700">No service providers found</p>
                      <p className="text-xs text-gray-400">Try loosening your search query or state selection.</p>
                      <button 
                        onClick={() => {
                          setServiceFilters({ state: "All States", city: "All Cities", maxPrice: 50000, jobType: "All Types" });
                          setSearchQuery("");
                        }}
                        className="text-xs text-blue-600 font-bold hover:underline"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-50 bg-white">
                      {filteredServices.map(service => (
                        <ServiceCard key={service.id} service={service} onBookService={handleOpenBookingModal} />
                      ))}
                    </div>
                  )
                ) : groupedJobs.length === 0 ? (
                  <div className="py-24 px-6 text-center space-y-3">
                    <div className="text-gray-300 flex justify-center"><Sliders className="w-12 h-12 stroke-1" /></div>
                    <p className="font-bold text-gray-700">No gigs match your filters</p>
                    <p className="text-xs text-gray-400">Try loosening your search query or selecting higher budgets.</p>
                    <button 
                      onClick={() => {
                        setSearchQuery("");
                        setFilters({ searchQuery: "", minBudget: 0, maxBudget: 999999, location: "", category: "", isVerifiedOnly: false });
                      }}
                      className="text-xs text-blue-600 font-bold hover:underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  groupedJobs.map(([key, group]) => (
                    <div key={key} className="space-y-0.5">
                      {/* Section Date Divider (Mirrors gray rows in screenshot) */}
                      <div className="bg-[#f3f4f6]/60 border-y border-gray-100/50 px-4 py-1.5 flex items-center justify-between">
                        <span className="text-gray-800 text-[12px] font-bold tracking-tight">
                          {group.title}
                        </span>
                        <span className="text-gray-400 text-[10px] font-medium font-mono">
                          {group.subtitle}
                        </span>
                      </div>

                      {/* Job cards inside list */}
                      <div className="divide-y divide-gray-50 bg-white">
                        {group.items.map(job => (
                          <JobCard
                            key={job.id}
                            job={job}
                            onSelect={setSelectedJob}
                            isNotified={notifications.includes(job.id)}
                            onToggleNotification={handleToggleNotification}
                            hasApplied={!!(myBids[job.id] && myBids[job.id].length > 0)}
                            onExpiryAlert={handleExpiryAlert}
                          />
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Active Filter Pill Overlays (Only for Jobs tab) */}
              {activeTab === "jobs" && filters.maxBudget < 999999 && (
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <div className="bg-blue-600 text-white rounded-xl py-3 px-4 shadow-xl flex items-center justify-between border border-blue-500/30 animate-in slide-in-from-bottom duration-300 select-none">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-blue-200" />
                      <span className="text-xs font-bold font-mono">
                        ₦{filters.minBudget} - ₦{filters.maxBudget}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setIsFilterOpen(true)}
                        className="text-[10px] uppercase font-bold text-blue-200 hover:text-white hover:underline transition-all"
                      >
                        Adjust
                      </button>
                      <button
                        onClick={handleRemovePill}
                        className="p-1 rounded-full hover:bg-blue-700 text-blue-200 hover:text-white transition-colors"
                        title="Dismiss filter"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Floating Action Circle button (Only for Jobs tab) */}
              {activeTab === "jobs" && (
                <button
                  onClick={() => setIsPostOpen(true)}
                  className="absolute bottom-16 right-4 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all z-10 border-2 border-white"
                  title="Post a New Gig"
                >
                  <PlusCircle className="w-6 h-6" />
                </button>
              )}
            </>
          )}

          {/* Calendar & Reminders Section Overlay */}
          {mockupSection === "calendar" && (
            <div className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden select-none animate-in fade-in slide-in-from-right duration-200">
              {/* Header */}
              <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-sm shrink-0">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <h3 className="font-extrabold text-xs tracking-tight">Service Calendar</h3>
                </div>
                <span className="text-[8px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  {bookings.filter(b => b.status === "accepted").length} Scheduled
                </span>
              </div>

              {/* Scrollable Calendar Body */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
                {/* Custom Month Grid: June 2026 */}
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-gray-800">June 2026</span>
                    <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Lagos, Nigeria</span>
                  </div>

                  {/* Day of Week Labels */}
                  <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                    <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {/* June 1, 2026 starts on Monday, so no leading empty slots needed */}
                    {Array.from({ length: 30 }, (_, idx) => {
                      const dayNum = idx + 1;
                      const dateStr = `2026-06-${dayNum.toString().padStart(2, "0")}`;
                      const isToday = dayNum === 25; // Today is June 25, 2026
                      
                      // Check for bookings on this date
                      const dayBookings = bookings.filter(b => b.date === dateStr);
                      const hasAccepted = dayBookings.some(b => b.status === "accepted");
                      const hasPending = dayBookings.some(b => b.status === "pending");
                      const hasRejected = dayBookings.some(b => b.status === "rejected");
                      
                      const isSelected = selectedCalendarDate === dateStr;

                      return (
                        <button
                          key={dayNum}
                          onClick={() => {
                            if (selectedCalendarDate === dateStr) {
                              setSelectedCalendarDate(null); // Toggle off
                            } else {
                              setSelectedCalendarDate(dateStr);
                            }
                          }}
                          className={`aspect-square rounded-lg flex flex-col items-center justify-center relative text-xs font-bold transition-all active:scale-95 ${
                            isToday 
                              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
                              : isSelected
                              ? "bg-slate-800 text-white"
                              : "hover:bg-slate-100 text-gray-700"
                          }`}
                        >
                          <span>{dayNum}</span>
                          {/* Dot Indicators */}
                          <div className="absolute bottom-1 flex gap-0.5 justify-center w-full">
                            {hasAccepted && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                            {hasPending && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                            {hasRejected && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Booking Lists */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
                      {selectedCalendarDate 
                        ? `Bookings for June ${selectedCalendarDate.split("-")[2]}, 2026` 
                        : "All Service Bookings"
                      }
                    </h4>
                    {selectedCalendarDate && (
                      <button 
                        onClick={() => setSelectedCalendarDate(null)}
                        className="text-[9px] font-extrabold text-blue-600 hover:underline"
                      >
                        Show All
                      </button>
                    )}
                  </div>

                  {(() => {
                    const filtered = selectedCalendarDate 
                      ? bookings.filter(b => b.date === selectedCalendarDate)
                      : bookings;

                    if (filtered.length === 0) {
                      return (
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-2">
                          <Calendar className="w-8 h-8 text-gray-300 mx-auto" />
                          <p className="text-xs text-gray-400 font-medium">No bookings scheduled on this date.</p>
                        </div>
                      );
                    }

                    return filtered.map(book => (
                      <div key={book.id} className="bg-white rounded-xl p-3 border border-gray-100 shadow-xs space-y-2 animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full ${book.avatarColor} text-white flex items-center justify-center font-extrabold text-xs shadow-xs`}>
                              {book.providerName.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div>
                              <h5 className="text-[11px] font-black text-gray-800">{book.providerName}</h5>
                              <p className="text-[9px] text-gray-400 font-medium flex items-center gap-1 mt-0.5">
                                <Clock className="w-2.5 h-2.5" />
                                <span>{book.date} • Offer: ₦{book.price.toLocaleString()}</span>
                              </p>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            book.status === "accepted" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                            book.status === "pending" ? "bg-amber-50 text-amber-700 border border-amber-100 animate-pulse" :
                            "bg-red-50 text-red-700 border border-red-100"
                          }`}>
                            {book.status === "accepted" ? "Accepted" : book.status === "pending" ? "Pending" : "Declined"}
                          </span>
                        </div>

                        <p className="text-[10px] text-gray-500 italic bg-slate-50 p-2 rounded-lg font-medium">
                          "{book.message}"
                        </p>

                        {/* Interactive Acceptance Simulation */}
                        {book.status === "pending" && (
                          <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-dashed border-gray-100">
                            <span className="text-[8px] text-gray-400 font-bold mr-auto">Simulate response:</span>
                            <button
                              onClick={() => handleRejectBooking(book.id)}
                              className="px-2 py-1 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 text-[9px] font-black uppercase transition-all"
                            >
                              Decline
                            </button>
                            <button
                              onClick={() => handleAcceptBooking(book.id)}
                              className="px-2 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700 text-[9px] font-black uppercase shadow-xs transition-all"
                            >
                              Accept Job
                            </button>
                          </div>
                        )}
                        
                        {book.status === "accepted" && (
                          <div className="flex items-center gap-1.5 text-[8px] text-emerald-600 font-bold pt-1 border-t border-dashed border-gray-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                            <span>This service is locked in. Reminder will trigger on morning of {book.date}.</span>
                          </div>
                        )}
                      </div>
                    ));
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* Messages & DM Section Overlay */}
          {mockupSection === "messages" && (
            <div className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden select-none animate-in fade-in slide-in-from-right duration-200">
              {/* Header */}
              <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-sm shrink-0">
                <div className="flex items-center gap-2">
                  {activeChatId ? (
                    <button 
                      onClick={() => setActiveChatId(null)} 
                      className="p-1 hover:bg-slate-800 rounded text-slate-300 font-bold text-xs"
                    >
                      ← Back
                    </button>
                  ) : null}
                  <h3 className="font-extrabold text-xs tracking-tight">
                    {activeChatId 
                      ? conversations.find(c => c.id === activeChatId)?.name 
                      : "MyGig Messages"
                    }
                  </h3>
                </div>
                {!activeChatId && (
                  <span className="text-[9px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-bold">
                    {unreadDMsCount} Unread
                  </span>
                )}
              </div>

              {activeChatId ? (
                // Active Chat Screen
                (() => {
                  const chat = conversations.find(c => c.id === activeChatId);
                  if (!chat) return null;
                  return (
                    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
                      {/* Gig context bar */}
                      <div className="bg-blue-50 border-b border-blue-100/50 px-4 py-1.5 flex items-center justify-between text-[10px] text-blue-800 font-medium shrink-0">
                        <span className="truncate max-w-[180px]">Gig: {chat.gigTitle}</span>
                        <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-bold text-[8px] uppercase">{chat.role}</span>
                      </div>

                      {/* Chat Bubbles */}
                      <div className="flex-1 p-3 overflow-y-auto space-y-2 flex flex-col bg-slate-50">
                        {chat.messages.map(m => (
                          <div 
                            key={m.id} 
                            className={`max-w-[85%] rounded-xl px-3 py-1.5 text-xs flex flex-col gap-0.5 shadow-xs ${
                              m.sender === "me" 
                                ? "bg-blue-600 text-white rounded-br-none self-end" 
                                : "bg-white text-gray-800 border border-gray-100 rounded-bl-none self-start"
                            }`}
                          >
                            <span>{m.text}</span>
                            <span className={`text-[7px] self-end opacity-75 ${m.sender === "me" ? "text-blue-200" : "text-gray-400"}`}>
                              {m.timestamp}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Message Composer */}
                      <div className="p-2 bg-white border-t border-gray-100 flex items-center gap-1.5 shrink-0">
                        <input
                          type="text"
                          placeholder="Type a message..."
                          value={typedMessage}
                          onChange={(e) => setTypedMessage(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendMessage(chat.id);
                          }}
                          className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-gray-800"
                        />
                        <button
                          onClick={() => handleSendMessage(chat.id)}
                          className="w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform shrink-0"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                // Chat List Screen
                <div className="flex-1 overflow-y-auto divide-y divide-gray-100 bg-white">
                  {conversations.map(chat => (
                    <div 
                      key={chat.id}
                      onClick={() => handleOpenChat(chat.id)}
                      className={`p-3.5 flex items-center gap-3 hover:bg-slate-50 cursor-pointer transition-colors ${
                        chat.unread ? "bg-blue-50/40" : ""
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-full ${chat.avatarColor} text-white flex items-center justify-center font-extrabold text-xs shadow-sm relative shrink-0`}>
                        {chat.name.split(" ").map(n => n[0]).join("")}
                        {chat.unread && (
                          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full ring-1 ring-white bg-blue-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-xs text-gray-800 truncate">{chat.name}</h4>
                          <span className="text-[9px] text-gray-400">{chat.time}</span>
                        </div>
                        <div className="flex items-center justify-between mt-0.5">
                          <p className="text-[10px] text-blue-600 font-bold truncate">Gig: {chat.gigTitle}</p>
                          <span className="text-[8px] bg-gray-100 text-gray-500 px-1 rounded font-bold uppercase">{chat.role}</span>
                        </div>
                        <p className={`text-xs mt-1 truncate ${chat.unread ? "text-gray-900 font-bold" : "text-gray-500"}`}>
                          {chat.lastMessage}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Notifications / Activity Section Overlay */}
          {mockupSection === "notifications" && (
            <div className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden select-none animate-in fade-in slide-in-from-left duration-200">
              {/* Header */}
              <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-sm shrink-0">
                <h3 className="font-extrabold text-xs tracking-tight flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                  <span>Activity Logs</span>
                </h3>
                {unreadNotificationsCount > 0 ? (
                  <button 
                    onClick={handleMarkNotificationsAsRead}
                    className="text-[9px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded font-bold transition-all"
                  >
                    Mark Read
                  </button>
                ) : (
                  <span className="text-[9px] text-gray-400 font-medium">All caught up!</span>
                )}
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-gray-100 bg-white">
                {notificationsList.map(notif => (
                  <div 
                    key={notif.id}
                    className={`p-3.5 flex gap-3 transition-colors ${
                      notif.unread ? "bg-blue-50/20" : ""
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-xs ${
                      notif.type === "win" ? "bg-emerald-50 text-emerald-600" :
                      notif.type === "lose" ? "bg-rose-50 text-rose-600" :
                      notif.type === "review" ? "bg-amber-50 text-amber-500" :
                      "bg-blue-50 text-blue-600"
                    }`}>
                      {notif.type === "win" ? <Check className="w-3.5 h-3.5 stroke-[3px]" /> :
                       notif.type === "lose" ? <X className="w-3.5 h-3.5 stroke-[3px]" /> :
                       notif.type === "review" ? <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" /> :
                       <Clock className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className={`text-[11px] ${notif.unread ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>
                          {notif.title}
                        </h4>
                        <span className="text-[8px] text-gray-400 shrink-0 font-mono">{notif.time}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-0.5 leading-normal">
                        {notif.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* User Profile Section Overlay */}
          {mockupSection === "profile" && (
            <div className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden select-none animate-in fade-in zoom-in-95 duration-200">
              {/* Profile Header Card */}
              <div className="bg-slate-900 text-white px-4 py-4 flex flex-col items-center text-center shrink-0 border-b border-slate-800">
                <div className="w-14 h-14 rounded-full bg-red-500 text-white flex items-center justify-center font-black text-xl shadow-xl border-2 border-slate-700 select-none relative">
                  TA
                  <div className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />
                </div>
                <h3 className="font-extrabold text-sm mt-1.5 tracking-tight">Tayo Adeniyi</h3>
                <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-red-500 animate-bounce" />
                  <span>Yaba, Lagos, Nigeria</span>
                </p>
                <span className="mt-1.5 text-[8px] font-extrabold tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/10 px-2 py-0.5 rounded-full uppercase">
                  Elite Gig Member
                </span>
              </div>

              {/* Account Division Switcher */}
              <div className="bg-slate-100 p-1 mx-3.5 mt-3 rounded-xl flex border border-slate-200 shrink-0">
                <button
                  onClick={() => setProfileRole("seeker")}
                  className={`flex-1 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all duration-150 ${
                    profileRole === "seeker" 
                      ? "bg-white text-blue-600 shadow-sm" 
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Seeker / Bidder
                </button>
                <button
                  onClick={() => setProfileRole("poster")}
                  className={`flex-1 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all duration-150 ${
                    profileRole === "poster" 
                      ? "bg-white text-blue-600 shadow-sm" 
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Job Poster
                </button>
              </div>

              {/* Profile Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
                {profileRole === "seeker" ? (
                  /* ========================================== */
                  /* SEEKER / BIDDER VIEW                       */
                  /* ========================================== */
                  <div className="space-y-3.5 animate-in fade-in duration-200">
                    {/* Seeker Metrics Grid */}
                    <div>
                      <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">Seeker Credibility</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Gigs Applied</span>
                          <span className="text-sm font-black text-blue-600 mt-0.5 block">
                            {Object.keys(myBids).filter(k => myBids[k].length > 0).length}
                          </span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Success Rate</span>
                          <span className="text-sm font-black text-emerald-600 mt-0.5 block">96%</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Completed Gigs</span>
                          <span className="text-sm font-black text-gray-800 mt-0.5 block">12</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">User Rating</span>
                          <span className="text-sm font-black text-amber-500 mt-0.5 block flex items-center gap-0.5">
                            4.9 <Star className="w-3 h-3 fill-amber-400 stroke-amber-500 shrink-0" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Earnings History Area Chart */}
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                      <div>
                        <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Earnings History</h4>
                        <p className="text-[8px] text-gray-400">Monthly gig income in Nigerian Naira</p>
                      </div>
                      
                      <div className="h-20 w-full mt-1.5">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={[
                              { week: "W1", amount: 4500 },
                              { week: "W2", amount: 12000 },
                              { week: "W3", amount: 22500 },
                              { week: "W4", amount: 32500 }
                            ]}
                            margin={{ top: 2, right: 2, left: -32, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="earningsColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="week" stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <Tooltip 
                              contentStyle={{ background: "#0f172a", border: "none", borderRadius: "6px", fontSize: "9px", color: "#fff", padding: "4px 8px" }}
                              labelStyle={{ fontWeight: "bold" }}
                              formatter={(value) => [`₦${Number(value).toLocaleString()}`, "Earnings"]}
                            />
                            <Area type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={1.5} fillOpacity={1} fill="url(#earningsColor)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Work Categories Bar Chart */}
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                      <div>
                        <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Gigs by Category</h4>
                        <p className="text-[8px] text-gray-400">Distribution of completed microtasks</p>
                      </div>
                      
                      <div className="h-20 w-full mt-1.5">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={[
                              { category: "Laundry", count: 5 },
                              { category: "Errands", count: 4 },
                              { category: "Food Prep", count: 3 }
                            ]}
                            layout="vertical"
                            margin={{ top: 2, right: 2, left: -16, bottom: 2 }}
                          >
                            <XAxis type="number" stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={8} tickLine={false} width={50} />
                            <Tooltip
                              contentStyle={{ background: "#0f172a", border: "none", borderRadius: "6px", fontSize: "9px", color: "#fff", padding: "4px 8px" }}
                              formatter={(value) => [`${value} gigs`, "Completed"]}
                            />
                            <Bar dataKey="count" fill="#10b981" radius={[0, 3, 3, 0]} barSize={9} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Interactive Bids and Proposals List */}
                    <div className="space-y-2">
                      <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">My Active Applications</h4>
                      {(() => {
                        const activeAppliedIds = Object.keys(myBids).filter(k => myBids[k].length > 0);
                        if (activeAppliedIds.length === 0) {
                          return (
                            <div className="bg-white p-4 rounded-xl border border-gray-100 text-center">
                              <p className="text-[10px] text-gray-400 font-bold">You haven't bidded on any gigs yet.</p>
                            </div>
                          );
                        }

                        return activeAppliedIds.map(jobId => {
                          const jobObj = jobs.find(j => j.id === jobId);
                          const userBid = myBids[jobId][0];
                          if (!jobObj || !userBid) return null;

                          return (
                            <div key={jobId} className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs flex justify-between items-center gap-2">
                              <div>
                                <h5 className="text-[10px] font-black text-gray-800 truncate max-w-[140px]">{jobObj.title}</h5>
                                <p className="text-[8px] text-gray-400 font-medium">Offered: ₦{(userBid.amount ?? 0).toLocaleString()}</p>
                              </div>
                              <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                                Bidded
                              </span>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                ) : (
                  /* ========================================== */
                  /* JOB POSTER VIEW                            */
                  /* ========================================== */
                  <div className="space-y-3.5 animate-in fade-in duration-200">
                    {/* Poster Metrics Grid */}
                    <div>
                      <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">Poster History</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Gigs Posted</span>
                          <span className="text-sm font-black text-indigo-600 mt-0.5 block">4</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Total Spent</span>
                          <span className="text-sm font-black text-emerald-600 mt-0.5 block">₦185,000</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Avg. Rating Given</span>
                          <span className="text-sm font-black text-gray-800 mt-0.5 block">4.8</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-xs">
                          <span className="text-[8px] font-bold text-gray-400 uppercase block">Active Hires</span>
                          <span className="text-sm font-black text-amber-500 mt-0.5 block">2</span>
                        </div>
                      </div>
                    </div>

                    {/* Monthly Spend Area Chart */}
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                      <div>
                        <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Monthly Spend</h4>
                        <p className="text-[8px] text-gray-400">Total Naira spent hiring service providers</p>
                      </div>
                      
                      <div className="h-20 w-full mt-1.5">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={[
                              { week: "W1", amount: 15000 },
                              { week: "W2", amount: 45000 },
                              { week: "W3", amount: 85000 },
                              { week: "W4", amount: 185000 }
                            ]}
                            margin={{ top: 2, right: 2, left: -26, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="spendColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="week" stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <Tooltip 
                              contentStyle={{ background: "#0f172a", border: "none", borderRadius: "6px", fontSize: "9px", color: "#fff", padding: "4px 8px" }}
                              labelStyle={{ fontWeight: "bold" }}
                              formatter={(value) => [`₦${Number(value).toLocaleString()}`, "Spent"]}
                            />
                            <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={1.5} fillOpacity={1} fill="url(#spendColor)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Gigs Posted by Type Bar Chart */}
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                      <div>
                        <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Gigs Posted by Type</h4>
                        <p className="text-[8px] text-gray-400">Categories of hired microtasks</p>
                      </div>
                      
                      <div className="h-20 w-full mt-1.5">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={[
                              { category: "Cooking", count: 2 },
                              { category: "Cleaning", count: 1 },
                              { category: "Errands", count: 1 }
                            ]}
                            layout="vertical"
                            margin={{ top: 2, right: 2, left: -16, bottom: 2 }}
                          >
                            <XAxis type="number" stroke="#94a3b8" fontSize={8} tickLine={false} />
                            <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={8} tickLine={false} width={50} />
                            <Tooltip
                              contentStyle={{ background: "#0f172a", border: "none", borderRadius: "6px", fontSize: "9px", color: "#fff", padding: "4px 8px" }}
                              formatter={(value) => [`${value} posts`, "Hired"]}
                            />
                            <Bar dataKey="count" fill="#6366f1" radius={[0, 3, 3, 0]} barSize={9} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* My Posted Gigs & Received Bids list */}
                    <div className="space-y-2">
                      <h4 className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">My Posted Gigs</h4>
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-xs space-y-2.5">
                        <div>
                          <div className="flex justify-between items-center">
                            <h5 className="text-[10px] font-black text-gray-800">Amala & Egusi Prep</h5>
                            <span className="text-[8px] font-black bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded uppercase">Active</span>
                          </div>
                          <p className="text-[8px] text-gray-400 mt-0.5 font-medium">Posted Today • Budget: ₦3,500</p>
                        </div>

                        {/* Seeded Bids Received */}
                        <div className="space-y-2 pt-2 border-t border-dashed border-gray-100">
                          <p className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest">Offers Received</p>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              <span className="text-[9px] font-bold text-gray-700">Amina Alao</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-extrabold text-gray-800">₦3,200</span>
                              <span className="text-[7px] font-black uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">Hired</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                              <span className="text-[9px] font-bold text-gray-500">Chinedu O.</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-bold text-gray-400">₦3,500</span>
                              <span className="text-[7px] font-black uppercase bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">Declined</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          </div>
          
          {/* Mobile Sticky Bottom Navigation Footer */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-150 py-2 px-6 flex justify-between items-center text-gray-600 select-none z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
            <button
              onClick={() => setMockupSection("feed")}
              className={`p-1.5 rounded-xl flex flex-col items-center gap-0.5 transition-all active:scale-90 ${
                mockupSection === "feed" ? "text-blue-600 font-bold" : "text-gray-500 hover:text-blue-600"
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span className="text-[9px] font-bold">Feed</span>
            </button>

            <button
              onClick={() => setMockupSection("notifications")}
              className={`relative p-1.5 rounded-xl flex flex-col items-center gap-0.5 transition-all active:scale-90 ${
                mockupSection === "notifications" ? "text-blue-600 font-bold" : "text-gray-500 hover:text-blue-600"
              }`}
            >
              <Bell className="w-5 h-5" />
              <span className="text-[9px] font-bold">Activity</span>
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("calendar")}
              className={`relative p-1.5 rounded-xl flex flex-col items-center gap-0.5 transition-all active:scale-90 ${
                mockupSection === "calendar" ? "text-blue-600 font-bold" : "text-gray-500 hover:text-blue-600"
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-[9px] font-bold">Calendar</span>
              {pendingBookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                  {pendingBookingsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("messages")}
              className={`relative p-1.5 rounded-xl flex flex-col items-center gap-0.5 transition-all active:scale-90 ${
                mockupSection === "messages" ? "text-blue-600 font-bold" : "text-gray-500 hover:text-blue-600"
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[9px] font-bold">Chat</span>
              {unreadDMsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-blue-600 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
                  {unreadDMsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMockupSection("profile")}
              className={`p-1.5 rounded-xl flex flex-col items-center gap-0.5 transition-all active:scale-90 ${
                mockupSection === "profile" ? "text-blue-600 font-bold" : "text-gray-500 hover:text-blue-600"
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px] font-black ${
                mockupSection === "profile" ? "bg-blue-600" : "bg-red-500"
              }`}>
                TA
              </div>
              <span className="text-[9px] font-bold">Profile</span>
            </button>
          </div>
        </div>

        {/* WIDESCREEN DESKTOP VIEW (Only visible on screens >= md) */}
        <div className="w-full hidden md:grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-300">
            
            {/* Left/Middle Column: Job Feed List (Takes 7 spans) */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-[760px]">
              
              {/* Header controls for desktop feed */}
              <div className="p-5 border-b border-gray-100 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black text-gray-800">
                      {activeTab === "jobs" ? "⚡ Quick Job Gigs (Expires < 24h)" : "📅 Scheduled Services Hub"}
                    </h2>
                    <p className="text-xs text-gray-400">
                      {activeTab === "jobs" 
                        ? "Explore urgent microtasks that automatically expire in less than 24 hours. Submit quick bids for fast payouts!" 
                        : "Hire professional service providers directly. Bookings are automatically synced and scheduled in your service calendar."}
                    </p>
                  </div>

                  {/* Desktop Tab Buttons */}
                  <div className="bg-gray-100 p-1 rounded-xl flex border border-gray-200">
                    <button
                      onClick={() => setActiveTab("jobs")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeTab === "jobs" 
                          ? "bg-white text-blue-600 shadow-sm" 
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Jobs
                    </button>
                    <button
                      onClick={() => setActiveTab("services")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                        activeTab === "services" 
                          ? "bg-white text-blue-600 shadow-sm" 
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <span>Services</span>
                    </button>
                  </div>
                </div>

                {/* Search and Filters Strip */}
                <div className="flex gap-2.5">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder={activeTab === "jobs" ? "Search by keywords, tags, or locations..." : "Search services, providers, or skills..."}
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      className="w-full bg-gray-50 text-xs text-gray-800 px-4 py-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 font-medium"
                    />
                    <Sliders className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                  </div>

                  {/* Trigger Filter Modal Button (Only for jobs) */}
                  {activeTab === "jobs" && (
                    <button
                      onClick={() => setIsFilterOpen(true)}
                      className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-600 transition-all active:scale-95"
                    >
                      <Sliders className="w-3.5 h-3.5 text-blue-600" />
                      <span>Filter Board</span>
                    </button>
                  )}

                  <button
                    onClick={handleRefreshFeed}
                    className="p-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-500 transition-all hover:text-blue-600"
                    title="Reload Feed"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick Shortcuts & Filter Pill Badges Indicator row */}
                {activeTab === "services" ? (
                  /* Desktop Services Filters */
                  <div className="grid grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-gray-150/50">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">State:</label>
                      <select
                        value={serviceFilters.state}
                        onChange={(e) => {
                          const stateVal = e.target.value;
                          setServiceFilters(prev => ({ 
                            ...prev, 
                            state: stateVal,
                            city: "All Cities"
                          }));
                        }}
                        className="bg-white border border-gray-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {STATES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">City:</label>
                      <select
                        value={serviceFilters.city}
                        onChange={(e) => {
                          setServiceFilters(prev => ({ ...prev, city: e.target.value }));
                        }}
                        className="bg-white border border-gray-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {(CITIES_BY_STATE[serviceFilters.state] || ["All Cities"]).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Job Type:</label>
                      <select
                        value={serviceFilters.jobType}
                        onChange={(e) => {
                          setServiceFilters(prev => ({ ...prev, jobType: e.target.value }));
                        }}
                        className="bg-white border border-gray-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      >
                        {SERVICE_TYPES.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Max Price (₦):</label>
                      <input
                        type="number"
                        placeholder="Max Price"
                        value={serviceFilters.maxPrice === 50000 ? "" : serviceFilters.maxPrice}
                        onChange={(e) => {
                          const val = e.target.value === "" ? 50000 : Number(e.target.value);
                          setServiceFilters(prev => ({ ...prev, maxPrice: val }));
                        }}
                        className="bg-white border border-gray-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5 bg-slate-50/50 p-3 rounded-xl border border-gray-100/80">
                    {/* Editable Budget Inputs */}
                    <div className="flex flex-col gap-1 border-b border-gray-150/50 pb-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Budget Range (₦):</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="relative flex items-center flex-1">
                          <span className="absolute left-2 text-[11px] font-bold text-gray-400">₦</span>
                          <input
                            type="number"
                            placeholder="Min"
                            value={filters.minBudget === 0 ? "" : filters.minBudget}
                            onChange={(e) => {
                              const val = e.target.value === "" ? 0 : Number(e.target.value);
                              setFilters(prev => ({ ...prev, minBudget: val }));
                            }}
                            className="w-full pl-5 pr-1.5 py-1 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                          />
                        </div>
                        <span className="text-gray-300 text-xs font-bold">-</span>
                        <div className="relative flex items-center flex-1">
                          <span className="absolute left-2 text-[11px] font-bold text-gray-400">₦</span>
                          <input
                            type="number"
                            placeholder="Max"
                            value={filters.maxBudget === 999999 ? "" : filters.maxBudget}
                            onChange={(e) => {
                              const val = e.target.value === "" ? 999999 : Number(e.target.value);
                              setFilters(prev => ({ ...prev, maxBudget: val }));
                            }}
                            className="w-full pl-5 pr-1.5 py-1 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-gray-700"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Presets:</span>
                      <button
                        onClick={() => {
                          const isActive = filters.isVerifiedOnly;
                          setFilters(prev => ({ ...prev, isVerifiedOnly: !isActive }));
                          showToast(isActive ? "Cleared verification filter." : "Filtered: Verified Clients Only");
                        }}
                        className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition-all shrink-0 cursor-pointer ${
                          filters.isVerifiedOnly
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                            : "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100"
                        }`}
                      >
                        Verified Poster Gigs ✓
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 font-medium pt-1.5 border-t border-gray-150/50">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">Active:</span>
                      {(filters.minBudget > 0 || filters.maxBudget < 999999) ? (
                        <span className="flex items-center gap-1 bg-blue-600 text-white border border-blue-600 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                          <span>Budget: ₦{filters.minBudget.toLocaleString()} - {filters.maxBudget === 999999 ? "∞" : "₦" + filters.maxBudget.toLocaleString()}</span>
                          <button onClick={() => setFilters(prev => ({ ...prev, minBudget: 0, maxBudget: 999999 }))} className="hover:text-red-200 cursor-pointer"><X className="w-3 h-3" /></button>
                        </span>
                      ) : null}
                      {filters.location && (
                        <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-lg text-[11px]">
                          <span>{filters.location}</span>
                          <button onClick={() => setFilters(prev => ({ ...prev, location: "" }))} className="hover:text-red-500 cursor-pointer"><X className="w-3 h-3" /></button>
                        </span>
                      )}
                      {filters.category && (
                        <span className="flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-100 px-2.5 py-1 rounded-lg text-[11px]">
                          <span>{filters.category}</span>
                          <button onClick={() => setFilters(prev => ({ ...prev, category: "" }))} className="hover:text-red-500 cursor-pointer"><X className="w-3 h-3" /></button>
                        </span>
                      )}
                      {filters.isVerifiedOnly && (
                        <span className="flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-1 rounded-lg text-[11px]">
                          <span>Verified Client Gigs</span>
                          <button onClick={() => setFilters(prev => ({ ...prev, isVerifiedOnly: false }))} className="hover:text-red-500 cursor-pointer"><X className="w-3 h-3" /></button>
                        </span>
                      )}
                      {(!filters.location && !filters.category && !filters.isVerifiedOnly && filters.maxBudget >= 999999 && filters.minBudget === 0) && (
                        <span className="text-gray-400 text-[11px] italic">No custom filters applied. Showing all.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Feed Lists sorted by date / Services list */}
              <div className="flex-1 overflow-y-auto divide-y divide-gray-50 bg-slate-50/30">
                {activeTab === "services" ? (
                  filteredServices.length === 0 ? (
                    <div className="py-32 px-6 text-center space-y-3 bg-white">
                      <UserCheck className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
                      <p className="font-bold text-gray-700">No service providers found</p>
                      <p className="text-xs text-gray-400">Try adjusting your filters or typing in search terms.</p>
                      <button 
                        onClick={() => {
                          setServiceFilters({ state: "All States", city: "All Cities", maxPrice: 50000, jobType: "All Types" });
                          setSearchQuery("");
                        }}
                        className="text-xs text-blue-600 font-bold hover:underline"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100 bg-white">
                      {filteredServices.map(service => (
                        <ServiceCard key={service.id} service={service} onBookService={handleOpenBookingModal} />
                      ))}
                    </div>
                  )
                ) : groupedJobs.length === 0 ? (
                  <div className="py-32 px-6 text-center space-y-3 bg-white">
                    <Sliders className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
                    <p className="font-bold text-gray-700">No gigs found</p>
                    <p className="text-xs text-gray-400">No active jobs fit your current search query or criteria.</p>
                  </div>
                ) : (
                  groupedJobs.map(([key, group]) => (
                    <div key={key}>
                      {/* Group Header */}
                      <div className="bg-slate-50/80 px-5 py-2 flex items-center justify-between border-y border-gray-100/55">
                        <span className="text-slate-800 text-xs font-bold uppercase tracking-wider">{group.title}</span>
                        <span className="text-slate-400 text-[10px] font-mono font-bold">{group.subtitle}</span>
                      </div>

                      <div className="divide-y divide-gray-50 bg-white">
                        {group.items.map(job => (
                          <div 
                            key={job.id} 
                            className={`transition-colors ${selectedJob?.id === job.id ? "bg-blue-50/30" : ""}`}
                          >
                            <JobCard
                              job={job}
                              onSelect={setSelectedJob}
                              isNotified={notifications.includes(job.id)}
                              onToggleNotification={handleToggleNotification}
                              hasApplied={!!(myBids[job.id] && myBids[job.id].length > 0)}
                              onExpiryAlert={handleExpiryAlert}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Column: Bid Details Drawer (Takes 5 spans) */}
            <div className="lg:col-span-5 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden h-[760px] flex flex-col">
              {selectedJob ? (
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                  {/* Detailed Preview pane */}
                  <div className="p-5 border-b border-gray-100 bg-slate-50/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                        {selectedJob.category}
                      </span>
                      <h3 className="font-extrabold text-gray-800 text-base mt-1.5 truncate">
                        {selectedJob.title}
                      </h3>
                    </div>
                    <button 
                      onClick={() => setSelectedJob(null)}
                      className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Bid details form scroll window */}
                  <div className="flex-1 overflow-y-auto p-5 space-y-6">
                    {/* Employer Profile & Indeed-Style Credibility Card */}
                    <div className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-xs space-y-3">
                      {/* Header Profile */}
                      <div className="p-4 bg-slate-50/70 border-b border-gray-150 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0 animate-pulse">
                            {selectedJob.clientName.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-extrabold text-gray-800">{selectedJob.clientName}</span>
                              {selectedJob.isVerified ? (
                                <span className="text-[9px] text-blue-700 font-bold bg-blue-100/70 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                                  <Award className="w-2.5 h-2.5 text-blue-600" /> Verified Poster
                                </span>
                              ) : (
                                <span className="text-[9px] text-gray-500 font-bold bg-gray-100 px-1.5 py-0.2 rounded">Standard Poster</span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 mt-0.5">
                              {Array.from({ length: 5 }, (_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < Math.floor(selectedJob.clientRating) ? "text-amber-500 fill-amber-500" : "text-gray-200"
                                  }`}
                                />
                              ))}
                              <span className="text-[10px] text-gray-400 font-bold ml-1">
                                {selectedJob.clientRating} • ({selectedJob.clientReviews?.length || 1} reviews)
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] font-semibold text-gray-500 sm:text-right sm:flex-col sm:gap-1">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gray-400" /> {selectedJob.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> Post: {selectedJob.timestampText}</span>
                        </div>
                      </div>

                      {/* Indeed-style Credibility Stats */}
                      <div className="px-4 pb-4 grid grid-cols-4 gap-2 text-center border-b border-gray-100">
                        <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-150">
                          <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Completed</span>
                          <span className="text-xs font-black text-gray-700">{selectedJob.clientStats?.completedGigs || 4} Gigs</span>
                        </div>
                        <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-150">
                          <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Spent</span>
                          <span className="text-xs font-black text-emerald-600">₦{(selectedJob.clientStats?.totalSpent || 12000).toLocaleString()}</span>
                        </div>
                        <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-150">
                          <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Active</span>
                          <span className="text-xs font-black text-blue-600">{selectedJob.clientStats?.activeGigs ?? 1} posted</span>
                        </div>
                        <div className="bg-gray-50/50 p-2 rounded-lg border border-gray-150">
                          <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Response</span>
                          <span className="text-xs font-black text-purple-600">{selectedJob.clientStats?.responseTime || "100% fast"}</span>
                        </div>
                      </div>

                      {/* Past Reviews & Comments from previous workers */}
                      <div className="px-4 pb-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                            <MessageSquare className="w-3 h-3 text-blue-500" /> Past Freelancer Feedback
                          </span>
                          <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-1.5 rounded">100% Recommended</span>
                        </div>
                        <div className="space-y-2 max-h-[140px] overflow-y-auto scrollbar-thin">
                          {(selectedJob.clientReviews || [
                            { id: "def-rev-d", author: "Bassey T.", rating: 5, comment: "Excellent client, extremely prompt with payment and instructions.", date: "24/06/2026" }
                          ]).map(rev => (
                            <div key={rev.id} className="p-2.5 bg-slate-50/60 border border-slate-150 rounded-lg text-left space-y-1">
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

                    {/* Scope details */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project Specification</h4>
                      <p className="text-xs text-gray-600 leading-relaxed bg-slate-50/30 p-3.5 rounded-xl border border-gray-100/50 whitespace-pre-line font-medium">
                        {selectedJob.description}
                      </p>
                    </div>

                    {/* Bid placement interface */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Submit Bid Proposal</h4>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-100/30">
                          <span className="text-[10px] font-bold text-blue-500 block uppercase">Client's Budget</span>
                          <span className="text-base font-black text-blue-800">₦{selectedJob.budget}</span>
                        </div>
                        <div className="bg-purple-50/50 p-3.5 rounded-xl border border-purple-100/30">
                          <span className="text-[10px] font-bold text-purple-500 block uppercase">Active Competitors</span>
                          <span className="text-base font-black text-purple-800">{selectedJob.bidsCount} bidded</span>
                        </div>
                      </div>

                      {/* Apply component inside right pane */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        {myBids[selectedJob.id] && myBids[selectedJob.id].length > 0 ? (
                          <div className="text-center py-4 space-y-2">
                            <CheckCircle2 className="w-10 h-10 text-blue-500 mx-auto" />
                            <h5 className="font-bold text-gray-800 text-sm">Your Proposal is Active</h5>
                            <p className="text-xs text-gray-400 max-w-xs mx-auto">
                              Your bid of ₦{myBids[selectedJob.id][0].amount} was successfully received and logged on the ledger!
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-gray-700 block">Your Pricing Pitch (₦)</label>
                              <input
                                type="number"
                                defaultValue={selectedJob.budget}
                                id={`desktop-bid-amount-${selectedJob.id}`}
                                className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-xs font-bold text-gray-800"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-gray-700 block">Your Capabilities Pitch</label>
                              <textarea
                                id={`desktop-bid-proposal-${selectedJob.id}`}
                                rows={3}
                                placeholder="State how quickly you can complete the work and your expertise..."
                                className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-xs text-gray-600 resize-none"
                              />
                            </div>
                            <button
                              onClick={() => {
                                const amountInput = document.getElementById(`desktop-bid-amount-${selectedJob.id}`) as HTMLInputElement;
                                const proposalInput = document.getElementById(`desktop-bid-proposal-${selectedJob.id}`) as HTMLTextAreaElement;
                                if (amountInput && proposalInput) {
                                  handleApplyBid(selectedJob.id, Number(amountInput.value), proposalInput.value);
                                }
                              }}
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-xs font-bold transition-all"
                            >
                              Submit Bid Proposal
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Competitor list */}
                    <div className="border-t border-gray-100 pt-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Competitor Bid Log</h4>
                        {selectedJob.acceptedBidId && (
                          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                            Gig Awarded
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2.5">
                        {getBidsForJob(selectedJob.id).map(b => {
                          const isWinner = selectedJob.acceptedBidId === b.id;
                          const isAnyWinnerSelected = !!selectedJob.acceptedBidId;
                          
                          return (
                            <div 
                              key={b.id} 
                              className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                                isWinner 
                                  ? "bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-400/20 shadow-sm" 
                                  : isAnyWinnerSelected 
                                    ? "bg-gray-50/40 border-gray-100 opacity-45 grayscale-[20%]" 
                                    : "bg-gray-50/50 border-gray-100 hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center gap-3 flex-1 min-w-0">
                                <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${
                                  isWinner ? "bg-emerald-600 text-white" : "bg-blue-100 text-blue-700"
                                }`}>
                                  {b.bidderName.charAt(0)}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <p className="text-xs font-bold text-gray-700 truncate">{b.bidderName}</p>
                                    {isWinner && (
                                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-md">
                                        Winner 🏆
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-gray-400 italic truncate">"{b.proposal}"</p>
                                </div>
                              </div>
                              <div className="text-right shrink-0 flex items-center gap-3">
                                <div>
                                  <p className="text-xs font-extrabold text-emerald-600">₦{b.amount.toLocaleString()}</p>
                                  <p className="text-[9px] text-gray-400">{b.timestamp}</p>
                                </div>

                                {/* Action: Pick Winner */}
                                <div>
                                  {isWinner ? (
                                    <span className="bg-emerald-500 text-white p-1 rounded-full flex items-center justify-center shadow-xs">
                                      <Check className="w-3 h-3" />
                                    </span>
                                  ) : !isAnyWinnerSelected ? (
                                    <button
                                      onClick={() => handleAcceptBid(selectedJob.id, b.id)}
                                      className="px-2 py-0.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded-md transition-all shadow-xs"
                                      title="Pick as winner"
                                    >
                                      Pick
                                    </button>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </div>
              ) : (
                /* Empty state right column details */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-100/50 shadow-inner">
                    <Award className="w-10 h-10 stroke-1" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-gray-800 font-black text-sm">Select a Gig to Place a Bid</h4>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                      Click on any microtask from the job feed to view specific deliverables, client ratings, and submit your pricing bid!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (filteredJobs.length > 0) setSelectedJob(filteredJobs[0]);
                    }}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold px-4 py-2 rounded-xl border border-blue-200/50 transition-colors"
                  >
                    Select First Gig
                  </button>
                </div>
              )}
            </div>

          </div>
      </main>

      {/* ========================================================= */}
      {/* INTERACTIVE MODALS AND SHEET OVERLAYS                       */}
      {/* ========================================================= */}

      {/* 1. Filter Settings Drawer (Mobile & Widescreen) */}
      <FilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onApplyFilters={setFilters}
        onResetFilters={() => setFilters({ searchQuery: "", minBudget: 0, maxBudget: 999999, location: "", category: "", isVerifiedOnly: false })}
      />

      {/* 2. Place Bid details modal panel */}
      <BidModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onSubmitBid={handleApplyBid}
        existingBids={selectedJob ? getBidsForJob(selectedJob.id) : []}
        hasApplied={selectedJob ? !!(myBids[selectedJob.id] && myBids[selectedJob.id].length > 0) : false}
        onAcceptBid={handleAcceptBid}
      />

      {/* 3. Post a new micro-job/gig popup panel */}
      <PostJobModal
        isOpen={isPostOpen}
        onClose={() => setIsPostOpen(false)}
        onPostJob={handlePostJob}
      />

      {/* 5. Booking Service details modal panel */}
      {selectedServiceToBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setSelectedServiceToBook(null)} />
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 flex flex-col border border-gray-100">
            {/* Header */}
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-extrabold text-sm tracking-tight">Book Service Provider</h3>
                  <p className="text-[10px] text-slate-300">Send direct hire proposal</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedServiceToBook(null)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 overflow-y-auto max-h-[420px]">
              {/* Provider Info Summary */}
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className={`w-10 h-10 rounded-full ${selectedServiceToBook.avatarColor} text-white flex items-center justify-center font-black text-sm`}>
                  {selectedServiceToBook.providerName.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-800">{selectedServiceToBook.providerName}</h4>
                  <p className="text-[10px] text-gray-400 font-medium flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 fill-amber-400 stroke-amber-500" />
                    <span>{selectedServiceToBook.rating} Rating • Starting from ₦{selectedServiceToBook.price.toLocaleString()}</span>
                  </p>
                </div>
              </div>

              {/* Offer Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Proposed Budget (₦)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-black">₦</span>
                  <input
                    type="number"
                    value={bookingPrice === 0 ? "" : bookingPrice}
                    onChange={(e) => setBookingPrice(Number(e.target.value))}
                    placeholder="Enter price range or offer"
                    className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                  />
                </div>
                <p className="text-[9px] text-gray-400">Specify what you're willing to pay for this service.</p>
              </div>

              {/* Date Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Service Booking Date</label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Message / Special Instructions</label>
                <textarea
                  rows={3}
                  value={bookingMessage}
                  onChange={(e) => setBookingMessage(e.target.value)}
                  placeholder="Describe what you need, e.g., 'Please wash 10 shirts and press them cleanly...'"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50 px-5 py-4 flex items-center justify-end gap-2 border-t border-slate-100 shrink-0">
              <button
                onClick={() => setSelectedServiceToBook(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBooking}
                disabled={bookingPrice <= 0 || !bookingDate}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-md shadow-emerald-700/15 transition-all flex items-center gap-1.5 active:scale-[0.98]"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Send Booking Request</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Easter Egg: Opera Browser Actions Menu panel */}
      {showOperaSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowOperaSettings(false)} />
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative z-10 p-5 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center font-black text-xs">O</span>
                <h3 className="font-bold text-gray-800 text-sm">Opera Mini Dev Tools</h3>
              </div>
              <button onClick={() => setShowOperaSettings(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-gray-500 leading-relaxed">
              This simulator emulates an embedded viewport on an Android phone using the Opera Mini browser. Customize the runtime simulation states below:
            </p>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setUserBalance(prev => prev + 5000);
                  showToast("Wallet funded with ₦5,000!");
                  setShowOperaSettings(false);
                }}
                className="w-full flex items-center justify-between p-3 bg-blue-50/50 hover:bg-blue-50 rounded-xl border border-blue-100/50 transition-all text-left"
              >
                <div>
                  <span className="text-xs font-bold text-blue-700 block">Top Up Wallet</span>
                  <span className="text-[9px] text-blue-500">Add ₦5,000 for mock bid fees</span>
                </div>
                <CreditCard className="w-4 h-4 text-blue-600" />
              </button>

              <button
                onClick={handleResetData}
                className="w-full flex items-center justify-between p-3 bg-red-50/50 hover:bg-red-50 rounded-xl border border-red-100/50 transition-all text-left"
              >
                <div>
                  <span className="text-xs font-bold text-red-700 block text-red-600">Reset Local Storage</span>
                  <span className="text-[9px] text-red-500">Purge local state and restore original seed list</span>
                </div>
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>

            <div className="pt-2 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400">
              <span>Platform Status: Live Mockup</span>
              <span>Naira rate: 1.00</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer copyright */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-slate-500 text-xs shrink-0">
        <p>© 2026 MyGig. Real-time microtask platform for quick service gigs and scheduled services.</p>
      </footer>

    </div>
  );
}
