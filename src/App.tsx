import React, { useState, useEffect } from "react";
import { TourStop, WhiteLie, UserTicket, CampusVote } from "./types";
import {
  initialTourStops,
  initialWhiteLies,
  initialCampusPoll,
  presetWhiteLies,
} from "./tourData";
import ShirtSimulator from "./components/ShirtSimulator";
import TourSchedule from "./components/TourSchedule";
import CheckoutModal from "./components/CheckoutModal";
import LiveHypeFeed from "./components/LiveHypeFeed";
import HypeVotingPoll from "./components/HypeVotingPoll";
import DJProfileMusic from "./components/DJProfileMusic";
import WhiteLiesLogo from "./components/WhiteLiesLogo";
import {
  Calendar,
  Ticket,
  Flame,
  UserCheck,
  Sparkles,
  Award,
  AlertTriangle,
  MapPin,
  Clock,
  Heart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function App() {
  // --- Core Application States ---
  const [stops, setStops] = useState<TourStop[]>(() => {
    const saved = localStorage.getItem("wlp_tour_stops");
    return saved ? JSON.parse(saved) : initialTourStops;
  });

  const [lies, setLies] = useState<WhiteLie[]>(() => {
    const saved = localStorage.getItem("wlp_tour_lies");
    return saved ? JSON.parse(saved) : initialWhiteLies;
  });

  const [candidates, setCandidates] = useState<CampusVote[]>(() => {
    const saved = localStorage.getItem("wlp_tour_candidates");
    return saved ? JSON.parse(saved) : initialCampusPoll;
  });

  const [bookedTickets, setBookedTickets] = useState<UserTicket[]>(() => {
    const saved = localStorage.getItem("wlp_user_tickets");
    return saved ? JSON.parse(saved) : [];
  });

  // UI state overlays
  const [selectedStopCheckout, setSelectedStopCheckout] = useState<TourStop | null>(null);
  const [waitlistStop, setWaitlistStop] = useState<TourStop | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistCompleted, setWaitlistCompleted] = useState(false);
  const [activeTicketDetail, setActiveTicketDetail] = useState<UserTicket | null>(null);
  const [tickerIndex, setTickerIndex] = useState(0);

  // --- Real-Time Countdown State ---
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  // --- Navigation & Hype Sticky Banner Ticker ---
  const hypeTickerMessages = [
    "🔥 ARIZONA STATE GA TICKETS DECREASING: ONLY 47 REMAINING NOW!",
    "⚡ SYRACUSE TICKETS LIVE & SELLING: 152 SPOTS REMAIN FOR OCT 23RD!",
    "🚨 TOUR SOLD OUT SPREE: AUSTIN, COLUMBUS, AND STATE COLLEGE COMPLETELY SECURED!",
    "🔥 EXCLUSIVITY NOTICE: WHITE LIE CUSTOM WHITE TEE SHIRT MANDATORY AT GATE STAGE GATE!",
    "🎵 DJ REDLOCKS REELING IN: EXCLUSIVE SET TAPES STREAMABLE DIRECTLY ON THE MASTER DECK!",
  ];

  useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % hypeTickerMessages.length);
    }, 4500);
    return () => clearInterval(tickerInterval);
  }, []);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("wlp_tour_stops", JSON.stringify(stops));
  }, [stops]);

  useEffect(() => {
    localStorage.setItem("wlp_tour_lies", JSON.stringify(lies));
  }, [lies]);

  useEffect(() => {
    localStorage.setItem("wlp_tour_candidates", JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem("wlp_user_tickets", JSON.stringify(bookedTickets));
  }, [bookedTickets]);

  // Kickoff Countdown Calculation: Target is Sept 18th, 2026 at 9:00 PM EST
  useEffect(() => {
    const kickoffTime = new Date("2026-09-18T21:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = kickoffTime - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isCompleted: false });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- Interaction Handlers ---

  // Handle upvoting lies
  const handleLikeLie = (id: string) => {
    setLies((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          const alreadyLiked = l.likedByUser;
          return {
            ...l,
            likes: alreadyLiked ? l.likes - 1 : l.likes + 1,
            likedByUser: !alreadyLiked,
          };
        }
        return l;
      })
    );
  };

  // Add periodic incoming crowd lies
  const handleAddIncomingLie = (incoming: WhiteLie) => {
    setLies((prev) => {
      // Avoid pushing duplicates if already created
      if (prev.some((l) => l.text.toLowerCase() === incoming.text.toLowerCase())) {
        return prev;
      }
      return [incoming, ...prev.slice(0, 39)]; // Buffer capped at 40
    });
  };

  // Post a brand-new custom lie from t-shirt simulator
  const handlePostLie = (text: string, category: "romance" | "academics" | "party" | "social" | "general") => {
    const randomSuffix = Math.floor(Math.random() * 900 + 100);
    const customUser = `anon_guest${randomSuffix}`;
    const collegeList = ["ASU", "UT Austin", "UW-Madison", "Ohio State", "Penn State", "FSU"];
    const randomCollege = collegeList[Math.floor(Math.random() * collegeList.length)] + " Student";

    const newConf: WhiteLie = {
      id: `custom-lie-${Date.now()}`,
      text: text,
      category: category,
      username: customUser,
      college: randomCollege,
      likes: 1,
      likedByUser: true,
      timestamp: "Just now",
    };

    setLies((prev) => [newConf, ...prev]);
  };

  // Upvote candidate campus Stop
  const handleVoteCandidate = (id: string) => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          return { ...c, votes: c.votes + 1 };
        }
        return c;
      })
    );
  };

  // Add custom new university contender
  const handleAddCandidate = (collegeName: string) => {
    const newContender: CampusVote = {
      id: `candidate-${Date.now()}`,
      college: collegeName,
      votes: 1,
    };
    setCandidates((prev) => [...prev, newContender]);
  };

  // Register successfully purchased ticket
  const handleBookTicketSuccess = (ticket: UserTicket) => {
    // Add to user ticket booklets
    setBookedTickets((prev) => [ticket, ...prev]);

    // Decrement corresponding tour stop remaining count
    setStops((prev) =>
      prev.map((stop) => {
        if (stop.id === ticket.stopId) {
          const nextRemaining = Math.max(0, stop.ticketsRemaining - 1);
          const nextVip = ticket.ticketType === "VIP_ALL_ACCESS"
            ? Math.max(0, stop.vipRemaining - 1)
            : stop.vipRemaining;

          return {
            ...stop,
            ticketsRemaining: nextRemaining,
            vipRemaining: nextVip,
            soldOut: nextRemaining <= 0,
          };
        }
        return stop;
      })
    );

    setActiveTicketDetail(ticket);
  };

  // Join waitlist for sold out show
  const handleJoinWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistName.trim() || !waitlistEmail.trim()) return;

    setWaitlistCompleted(true);
    setTimeout(() => {
      setWaitlistStop(null);
      setWaitlistCompleted(false);
      setWaitlistName("");
      setWaitlistEmail("");
    }, 2500);
  };

  const handleScrollToSegment = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="main-application-frame" className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-pink-500 selection:text-white">
      
      {/* 🚀 FOMO Sticky Header Banner */}
      <div className="bg-pink-500 text-black py-2.5 px-4 font-mono text-xs font-bold uppercase overflow-hidden relative border-b border-pink-400 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="bg-black text-[9px] text-pink-400 px-1.5 py-0.5 rounded font-black tracking-wider animate-pulse border border-pink-500/10">ALERT</span>
            <div className="relative h-4 overflow-hidden w-[260px] sm:w-[480px] md:w-[680px]">
              <span
                key={tickerIndex}
                className="absolute inset-0 block truncate transition-transform duration-500 transform translate-y-0 text-[10px] sm:text-xs"
              >
                {hypeTickerMessages[tickerIndex]}
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1.5 shrink-0 text-[11px]">
            <Clock size={12} className="text-black" />
            <span>UTC LOCALTIME: 2026</span>
          </div>
        </div>
      </div>

      {/* Primary Header & Navigation Menu */}
      <header id="brand-header" className="sticky top-0 bg-black/90 backdrop-blur-md border-b border-zinc-900 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          
          {/* SVG Branded College Tour Logo */}
          <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 cursor-pointer group">
            <WhiteLiesLogo className="shrink-0 group-hover:scale-110 transition-all duration-300" size={52} />

            <div className="text-left">
              <div className="flex items-center gap-1">
                <span className="font-display font-black text-sm tracking-tight text-white uppercase sm:text-base leading-none">
                  WHITE LIES
                </span>
                <span className="font-display text-[9px] font-mono border border-pink-500/40 text-pink-500 px-1 py-0.5 rounded font-bold tracking-widest leading-none">
                  CLUB
                </span>
              </div>
              <span className="font-mono text-[9px] block text-zinc-500 uppercase tracking-widest font-semibold mt-0.5">
                FALL COLLEGE TOUR
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-[11.5px] font-mono tracking-wider text-zinc-400">
            <button
              onClick={() => handleScrollToSegment("shirt-generator-card")}
              className="bg-transparent border-0 hover:text-pink-500 cursor-pointer transition-colors"
            >
              T-SHIRT STUDIO
            </button>
            <button
              onClick={() => handleScrollToSegment("tour-dates-list")}
              className="bg-transparent border-0 hover:text-pink-500 cursor-pointer transition-colors"
            >
              TOUR SCHEDULE
            </button>
            <button
              onClick={() => handleScrollToSegment("hype-wall-discussion")}
              className="bg-transparent border-0 hover:text-pink-500 cursor-pointer transition-colors"
            >
              WALL OF CONFESSIONS
            </button>
            <button
              onClick={() => handleScrollToSegment("campus-hype-poll")}
              className="bg-transparent border-0 hover:text-pink-500 cursor-pointer transition-colors"
            >
              LOBBY EXPANSIONS
            </button>
            <button
              onClick={() => handleScrollToSegment("dj-profile-soundboard")}
              className="bg-transparent border-0 hover:text-pink-500 cursor-pointer transition-colors"
            >
              DJ MIXES
            </button>
          </nav>

          {/* Wallet Trigger Button */}
          <div className="flex items-center gap-3">
            {bookedTickets.length > 0 ? (
              <button
                type="button"
                onClick={() => handleScrollToSegment("tour-dates-list")}
                className="bg-pink-500/10 border border-pink-500/40 hover:bg-pink-500 hover:text-white text-pink-400 font-mono text-xs py-1.5 px-3 rounded-full flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer font-bold animate-pulse"
                title="View Secured Admissions"
              >
                <Ticket size={13} />
                <span>MY WALLET ({bookedTickets.length})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleScrollToSegment("tour-dates-list")}
                className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-200 font-mono text-xs py-1.5 px-3.5 rounded-full flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
              >
                <Ticket size={13} className="text-zinc-500" />
                <span>Get Ticket</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout Banner & Grid content */}
      <main className="max-w-7xl mx-auto px-4 pb-24 pt-6 space-y-12">
        
        {/* ===================== HERO SEGMENT & COUNTDOWN ===================== */}
        <section id="hero-segment" className="relative bg-zinc-950 border border-zinc-900 rounded-3xl p-6 md:p-12 overflow-hidden flex flex-col items-center justify-center text-center grid-pattern shadow-2xl">
          
          {/* Big Pink Neon glow circle behind Title */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-gradient-to-tr from-pink-500/10 to-rose-600/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Top Logo Badge Graphic overlay */}
          <div className="mb-6 relative scale-110 sm:scale-125 z-10 flex flex-col items-center justify-center">
            {/* Custom high-end interactive vector Logo badge requested by user */}
            <WhiteLiesLogo size={180} className="transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer" />

            <p className="text-zinc-400 font-mono text-[10px] sm:text-xs tracking-widest uppercase font-extrabold mt-6">
              THE EXCLUSIVE FALL CAMPUS COLLABORATION
            </p>
          </div>

          <p className="max-w-2xl text-zinc-400 text-xs sm:text-sm leading-relaxed mt-2 z-10">
            A nationwide collegiate rave experiment where social filters are deactivated. Everyone wears a white crop top/T-shirt customized with their biggest, most notorious, or funniest white lie. Write your lie, secure your gate receipt pass, and claim your lock. 
          </p>

          {/* Countdown Clock (FOMO Induction Reactor) */}
          <div id="fomo-countdown-clock" className="mt-10 mb-6 bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl max-w-xl w-full z-10 relative">
            
            {/* Live Indicator blinker */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-950 border border-zinc-800/80 rounded-full px-3 py-1 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-pink-500 animate-ping"></span>
              <span className="h-2 w-2 rounded-full bg-pink-500 absolute"></span>
              <span className="text-[9px] font-mono text-pink-400 uppercase tracking-widest font-black leading-none">
                T-MINUS TICKER
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-2">
              <div className="bg-zinc-950 border border-zinc-850 p-3 sm:p-4 rounded-xl">
                <span className="font-display text-2xl sm:text-4xl font-bold text-zinc-100 block tracking-tight">
                  {timeLeft.days.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider mt-1">Days</span>
              </div>
              <div className="bg-zinc-950 border border-zinc-850 p-3 sm:p-4 rounded-xl">
                <span className="font-display text-2xl sm:text-4xl font-bold text-zinc-100 block tracking-tight">
                  {timeLeft.hours.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider mt-1">Hours</span>
              </div>
              <div className="bg-zinc-950 border border-zinc-850 p-3 sm:p-4 rounded-xl">
                <span className="font-display text-2xl sm:text-4xl font-bold text-zinc-100 block tracking-tight">
                  {timeLeft.minutes.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider mt-1">Mins</span>
              </div>
              <div className="bg-zinc-950 border border-zinc-850 p-3 sm:p-4 rounded-xl">
                <span className="font-display text-2xl sm:text-4xl font-bold text-rose-500 block tracking-tight animate-pulse">
                  {timeLeft.seconds.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] font-mono text-rose-500/80 uppercase block tracking-wider mt-1">Secs</span>
              </div>
            </div>

            <div className="mt-4 text-[11px] font-mono text-zinc-400 uppercase tracking-wider flex items-center justify-center gap-1.5">
              <span>UNITS TICKING TO TOUR KICKOFF IN AUSTIN, TX</span>
              <span className="text-pink-500 font-bold">&bull; FALL OPENER</span>
            </div>
          </div>

          {/* Quick interactive stats banner */}
          <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-8 text-xs font-mono text-zinc-500 z-10 border-t border-zinc-900 pt-6 w-full max-w-xl">
            <span className="flex items-center gap-1.5">
              <Flame size={14} className="text-pink-500" />
              <strong className="text-zinc-300">8,350+</strong> Students RSVPs
            </span>
            <span className="flex items-center gap-1.5">
              <Award size={14} className="text-amber-500" />
              <strong className="text-zinc-300">3 / 7</strong> Tour Stops Sold-Out
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={14} className="text-pink-400" />
              <strong className="text-zinc-300">18K+</strong> Lies Drafted
            </span>
          </div>
        </section>

        {/* ===================== GRID 1: SHIRT STUDIO & COMMUNITY DISCUSSIONS ===================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* T-Shirt Simulator Studio config */}
          <div className="col-span-1 lg:col-span-6 space-y-4">
            <ShirtSimulator onPostLie={handlePostLie} />
          </div>

          {/* Real-time Dynamic Confessions Social Stream */}
          <div className="col-span-1 lg:col-span-6">
            <LiveHypeFeed lies={lies} onLikeLie={handleLikeLie} onAddIncomingLie={handleAddIncomingLie} />
          </div>
        </section>

        {/* ===================== MIDDLE EVENT LOGISTICS ROW (TICKETS & VENUES) ===================== */}
        <section className="space-y-4">
          <TourSchedule
            stops={stops}
            bookedTickets={bookedTickets}
            onSelectStop={(stop) => {
              setSelectedStopCheckout(stop);
            }}
            onJoinWaitlist={(stop) => {
              setWaitlistStop(stop);
            }}
            onViewTicket={(ticket) => {
              setActiveTicketDetail(ticket);
            }}
          />
        </section>

        {/* ===================== GRID 3: DJ DECK & EXPANSION VOTING ===================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sound decks DJ profile */}
          <div className="col-span-1 lg:col-span-7">
            <DJProfileMusic />
          </div>

          {/* Lobby polling campus list */}
          <div className="col-span-1 lg:col-span-5">
            <HypeVotingPoll
              candidates={candidates}
              onVote={handleVoteCandidate}
              onAddCandidate={handleAddCandidate}
            />
          </div>
        </section>
      </main>

      {/* ===================== INLINE MODALS AND OVERLAYS ===================== */}

      {/* 1. SECURE PASS CHECKOUT GATEWAY MODAL */}
      {selectedStopCheckout && (
        <CheckoutModal
          stop={selectedStopCheckout}
          onClose={() => setSelectedStopCheckout(null)}
          onSuccess={handleBookTicketSuccess}
        />
      )}

      {/* 2. JOIN WAITLIST DRAWER/MODAL */}
      {waitlistStop && (
        <div id="waitlist-drawer" className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl max-w-md w-full relative overflow-hidden">
            <button
              onClick={() => setWaitlistStop(null)}
              className="absolute top-4 right-4 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-zinc-200 p-2 rounded-full cursor-pointer"
            >
              &times;
            </button>

            {!waitlistCompleted ? (
              <form onSubmit={handleJoinWaitlistSubmit} className="space-y-4 text-left">
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-pink-500 uppercase font-semibold">CAMPUS SOLD OUT LOCK</span>
                  <h3 className="font-display text-xl font-bold text-zinc-100 mt-1">Join {waitlistStop.college} Waitlist</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Passes for this show are 100% claimed. Enter your details below to lock-in standby notifications. If attendees cancel, spot coupons are automatically text-broadcasted.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 mb-1 uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      value={waitlistName}
                      onChange={(e) => setWaitlistName(e.target.value)}
                      placeholder="e.g., Brandon Miller"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-red-500 placeholder-zinc-600 text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 mb-1 uppercase">Student Email</label>
                    <input
                      type="email"
                      required
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="bmiller@osu.edu"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-red-500 placeholder-zinc-600 text-zinc-100"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-zinc-100 hover:bg-white text-zinc-900 font-mono text-xs py-3 rounded-xl border-0 cursor-pointer font-bold transition-all active:scale-95"
                >
                  Confirm Standby Placement
                </button>
              </form>
            ) : (
              <div className="text-center py-6">
                <span className="text-rose-400 text-2xl mb-2 block animate-pulse">✦ SUCCESS ✦</span>
                <h4 className="font-display font-medium text-zinc-100 text-lg">Waitlist Confirmed</h4>
                <p className="text-xs text-zinc-500 mt-1">
                  You are registered as Standby #{Math.floor(Math.random() * 85 + 14)} for {waitlistStop.city}. We will reach out instantly via email if a pass slot opens up.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. CHOSEN ACTIVE TICKET STUB DRAWER VIEW */}
      {activeTicketDetail && (
        <div id="ticket-drawer" className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl max-w-md w-full relative">
            <button
              onClick={() => setActiveTicketDetail(null)}
              className="absolute top-4 right-4 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-zinc-200 p-2.5 rounded-full cursor-pointer"
            >
              &times;
            </button>

            <div className="text-left mb-4">
              <span className="text-[10px] font-mono tracking-widest text-pink-500 uppercase font-bold">YOUR MOBILE TICKET WALLET</span>
              <h3 className="font-display text-xl font-bold text-zinc-100 mt-1">Active Credentials Pass</h3>
            </div>

            {/* Print concert pass view */}
            <div className="bg-white text-zinc-950 rounded-2xl border-2 border-dashed border-zinc-200 overflow-hidden relative shadow-2xl flex flex-col justify-between">
              
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-pink-500 via-zinc-900 to-pink-500"></div>

              {/* Upper Section */}
              <div className="p-4 flex justify-between items-start">
                <div>
                  <span className="px-1.5 py-0.5 bg-black text-white rounded text-[8px] font-mono uppercase font-bold tracking-wider">
                    {activeTicketDetail.ticketType === "VIP_ALL_ACCESS" ? "VIP ALL ACCESS" : "STUDENT ADMISSION"}
                  </span>
                  <h4 className="font-display text-base font-bold uppercase tracking-tight mt-1 leading-tight text-neutral-900">
                    DJ REDLOCKS TOUR
                  </h4>
                  <p className="text-[9px] font-mono text-zinc-400 uppercase font-semibold">
                    White Lies College Party
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-zinc-400 block">PASS ID</span>
                  <span className="text-xs font-mono font-bold text-zinc-900">{activeTicketDetail.id}</span>
                </div>
              </div>

              {/* Info grid */}
              <div className="px-4 pb-3 grid grid-cols-2 gap-2 text-left border-b border-dashed border-zinc-200 text-xs text-zinc-800">
                <div>
                  <span className="text-[8px] font-mono text-zinc-400 block uppercase">COLLEGE RESIDENCE</span>
                  <span className="font-bold text-zinc-900 truncate block leading-none">
                    {stops.find((s) => s.id === activeTicketDetail.stopId)?.college || "Arizona State"}
                  </span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-zinc-400 block uppercase">VENUE ENTRANCE</span>
                  <span className="font-bold text-zinc-900 truncate block leading-none">
                    {stops.find((s) => s.id === activeTicketDetail.stopId)?.venue || "The Inferno Plaza"}
                  </span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-zinc-400 block uppercase">REGISTRATION DATE</span>
                  <span className="font-bold text-zinc-900 block leading-none">{activeTicketDetail.purchaseDate}</span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-zinc-400 block uppercase">VISITOR NAME</span>
                  <span className="font-bold text-zinc-950 truncate block leading-none">{activeTicketDetail.buyerName}</span>
                </div>
              </div>

              {/* Signature White Lie Block */}
              <div className="bg-zinc-50 px-4 py-3 flex flex-col items-center justify-center border-b border-dashed border-zinc-200 text-center">
                <span className="text-[8px] font-mono text-zinc-400 block uppercase tracking-wider">YOUR ENTRY SIGNATURE LIE (ON WHITE TEE)</span>
                <span className="font-marker text-rose-500 font-bold text-base uppercase tracking-tight mt-1">
                  "{activeTicketDetail.shirtLie}"
                </span>
              </div>

              {/* QR Gate Scan block */}
              <div className="px-4 py-3 bg-zinc-100/50 flex flex-col items-center justify-center gap-1.5">
                <div className="w-14 h-14 bg-white border border-zinc-200 p-1 rounded flex items-center justify-center relative shadow-inner">
                  <div className="w-full h-full bg-slate-900 rounded opacity-80" style={{
                    backgroundImage: "radial-gradient(circle, #005 25%, transparent 25%), radial-gradient(circle, #005 25%, transparent 25%)",
                    backgroundSize: "6px 6px",
                    backgroundPosition: "0 0, 3px 3px"
                  }}></div>
                  <div className="absolute top-1 left-1 w-3 h-3 bg-black"></div>
                  <div className="absolute top-1 right-1 w-3 h-3 bg-black"></div>
                  <div className="absolute bottom-1 left-1 w-3 h-3 bg-black"></div>
                </div>
                <div className="text-center font-mono space-y-0.5">
                  <span className="text-[8px] text-zinc-400 block">PRESENT AT STANDBY GATE TICKETING DOORS</span>
                  <span className="text-[9px] text-zinc-800 font-bold tracking-widest">{activeTicketDetail.qrCodeValue.split(':')[1]}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTicketDetail(null)}
              className="mt-4 w-full bg-pink-500 hover:bg-pink-600 text-white font-mono text-xs py-2.5 rounded-xl border-0 cursor-pointer"
            >
              Close Passport Booklet
            </button>
          </div>
        </div>
      )}

      {/* Page Footer */}
      <footer id="brand-footer" className="bg-zinc-950 border-t border-zinc-900 py-10 text-center relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 font-mono text-xs">
          <div className="text-left space-y-1">
            <span className="text-zinc-300 font-bold block uppercase tracking-wide">WHITE LIES TOUR CO.</span>
            <p className="text-[11px] text-zinc-600">
              Created for brand promotion and FOMO college tour management. Mock reservations only. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="text-pink-500 font-bold hover:underline cursor-pointer">Security Code Policy</span>
            <span>&bull;</span>
            <span className="text-zinc-400 hover:underline cursor-pointer">Support Desk</span>
            <span>&bull;</span>
            <span className="text-zinc-400 hover:underline cursor-pointer">DJ Bookings</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
