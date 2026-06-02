import React, { useState, useEffect } from "react";
import { WhiteLie } from "../types";
import { presetWhiteLies } from "../tourData";
import { Heart, Search, MessageSquare, Sparkles, Flame, User, Radio } from "lucide-react";

interface LiveHypeFeedProps {
  lies: WhiteLie[];
  onLikeLie: (id: string) => void;
  onAddIncomingLie: (lie: WhiteLie) => void;
}

export default function LiveHypeFeed({ lies, onLikeLie, onAddIncomingLie }: LiveHypeFeedProps) {
  const [activeTab, setActiveTab] = useState<"all" | "romance" | "academics" | "party" | "social">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [tickerCount, setTickerCount] = useState(1);

  // List of potential colleges to pull mock incoming posts from
  const mockColleges = [
    "UT Austin",
    "Ohio State",
    "Penn State",
    "ASU (Tempe)",
    "FSU",
    "Syracuse Univ",
    "UW-Madison",
    "Michigan",
    "Indiana Univ",
    "UCLA",
    "Florida State"
  ];

  const mockUsernames = [
    "party_beast", "scholar_sleeper", "ghost_texter", "single_season", "no_cap_99",
    "freshman_fomo", "greek_life_guru", "red_bull_addict", "redlocks_hype", "neon_lover",
    "midterm_survivor", "toxic_text3r", "lib_couch_dweller", "bartender_friend"
  ];

  // Tick periodic mock incoming "Lies" to create an active crowd sensation
  useEffect(() => {
    const timer = setInterval(() => {
      // Pick random category
      const categories: ("romance" | "academics" | "party" | "social")[] = ["romance", "academics", "party", "social"];
      const randomCat = categories[Math.floor(Math.random() * categories.length)];
      
      // Pull random text
      const list = presetWhiteLies[randomCat];
      const randomLieText = list[Math.floor(Math.random() * list.length)];
      
      // Prevent duplicating something immediately on screen
      if (lies.some((l) => l.text === randomLieText)) return;

      const randomCollege = mockColleges[Math.floor(Math.random() * mockColleges.length)];
      const randomUsername = mockUsernames[Math.floor(Math.random() * mockUsernames.length)] + Math.floor(Math.random() * 90);

      const incoming: WhiteLie = {
        id: `incoming-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        text: randomLieText,
        category: randomCat,
        username: randomUsername,
        college: randomCollege,
        likes: Math.floor(Math.random() * 25 + 5),
        timestamp: "Just now"
      };

      onAddIncomingLie(incoming);
      setTickerCount((prev) => prev + 1);

    }, 11000); // Trigger every 11 seconds to keep the board fresh and simulating a highly active student audience

    return () => clearInterval(timer);
  }, [lies]);

  const getFilteredLies = () => {
    return lies
      .filter((l) => {
        const matchesCategory = activeTab === "all" || l.category === activeTab;
        const matchesSearch =
          l.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
          l.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
          l.college.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => b.likes - a.likes); // Order by popular upvotes for maximum comedy
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "romance":
        return "bg-rose-950/40 text-rose-400 border-rose-500/20";
      case "academics":
        return "bg-blue-950/40 text-blue-400 border-blue-500/20";
      case "party":
        return "bg-amber-950/40 text-amber-500 border-amber-500/20";
      case "social":
        return "bg-emerald-950/40 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-zinc-900 text-zinc-400 border-zinc-800";
    }
  };

  return (
    <div id="hype-wall-discussion" className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden grid-pattern flex flex-col h-[700px]">
      {/* Absolute Header with Live status indicator */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-zinc-800/60 shrink-0">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-500"></span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-pink-500 uppercase font-extrabold flex items-center gap-1">
              LIVE BROADCAST <Radio size={10} className="text-pink-500 animate-pulse" />
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold text-zinc-100">
            Wall of Lies
          </h3>
          <p className="text-xs text-zinc-400">
            What lies are students wearing at other campuses? Upvote the funniest ones.
          </p>
        </div>

        {/* Live counter of collective buzz */}
        <div className="bg-zinc-900 border border-zinc-800/80 px-3 py-1.5 rounded-xl text-center flex items-center gap-2 shrink-0">
          <Flame size={14} className="text-orange-500 animate-pulse" />
          <span className="text-[10.5px] font-mono text-zinc-300">
            <strong className="text-zinc-100">{lies.reduce((acc, curr) => acc + curr.likes, 0)}</strong> Upvotes Tallied
          </span>
        </div>
      </div>

      {/* Filter and Search Actions */}
      <div className="flex flex-col md:flex-row gap-3 py-4 shrink-0">
        {/* Category filtering */}
        <div className="flex flex-wrap gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800 flex-1 overflow-x-auto">
          {(["all", "romance", "academics", "party", "social"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`text-xs font-mono py-1.5 px-3 rounded-lg capitalize border-0 cursor-pointer transition-all ${
                activeTab === tab
                  ? "bg-zinc-800 text-pink-500 font-semibold"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div className="relative md:w-64 max-w-full shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campuses or lies..."
            className="w-full bg-zinc-900 border border-zinc-800 text-xs py-2 px-3 pl-8 rounded-xl text-zinc-200 focus:outline-none focus:border-pink-500/50"
          />
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600" />
        </div>
      </div>

      {/* Main Stream of Lies */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 scrollbar-thin">
        {getFilteredLies().length === 0 ? (
          <div className="text-center py-24 bg-zinc-900/10 border border-zinc-900/40 rounded-2xl flex flex-col items-center justify-center">
            <Search size={32} className="text-zinc-700 mb-2" />
            <p className="text-xs font-mono text-zinc-500">
              No matching whiteboard confessions found. Customizer yours below!
            </p>
          </div>
        ) : (
          getFilteredLies().map((lie) => (
            <div
              key={lie.id}
              className="bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 p-4 rounded-2xl flex items-start justify-between gap-4 transition-all hover:bg-zinc-900/70 relative group"
            >
              {/* Conf confession design details */}
              <div className="space-y-3 flex-1 text-left">
                {/* Meta header user and college */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-200 font-medium">
                    <div className="w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                      <User size={10} className="text-zinc-400" />
                    </div>
                    <span>@{lie.username}</span>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-mono">&bull;</span>
                  <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 py-0.5 px-2 rounded-md border border-zinc-800/80 uppercase">
                    {lie.college}
                  </span>
                </div>

                {/* Actual Lie T-Shirt Style text */}
                <div className="bg-white px-4 py-3 rounded-xl shadow-md transform rotate-[-0.5deg] group-hover:rotate-1 hover:rotate-0 transition-transform relative border-l-4 border-rose-500 select-none">
                  <div className="absolute top-1 right-2 text-[9px] font-mono text-zinc-300 font-bold tracking-widest leading-none">SHARPIE™</div>
                  <p className="font-marker text-lg text-zinc-900 tracking-tight leading-snug uppercase break-all">
                    "{lie.text}"
                  </p>
                </div>

                {/* Footer labels category & timestamp */}
                <div className="flex items-center justify-between mt-1 text-[10px] font-mono">
                  <span className={`px-2 py-0.5 rounded border capitalize ${getCategoryColor(lie.category)}`}>
                    {lie.category} confess
                  </span>
                  <span className="text-zinc-600">{lie.timestamp}</span>
                </div>
              </div>

              {/* Heart/Upvote interaction on Right */}
              <div className="flex flex-col items-center gap-1 shrink-0 bg-zinc-950 p-2 rounded-xl border border-zinc-900/80 group-hover:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => onLikeLie(lie.id)}
                  className={`p-2.5 rounded-full ${
                    lie.likedByUser
                      ? "text-pink-500 bg-pink-500/10 scale-110"
                      : "text-zinc-500 hover:text-pink-400 bg-transparent"
                  } border-0 transition-all cursor-pointer hover:bg-pink-500/5 active:scale-90`}
                >
                  <Heart size={16} fill={lie.likedByUser ? "#ec4899" : "none"} />
                </button>
                <span className={`text-xs font-mono font-bold ${lie.likedByUser ? "text-pink-500" : "text-zinc-400"}`}>
                  {lie.likes}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Small live dynamic activity indicator ticker at very bottom */}
      <div className="mt-4 shrink-0 bg-pink-950/20 border border-pink-500/10 p-2.5 rounded-xl flex items-center justify-between text-[11px] font-mono text-pink-400">
        <span className="flex items-center gap-1.5">
          <Sparkles size={11} className="text-pink-500" />
          CONFESSIONS BROADCASTING IN REAL-TIME
        </span>
        <span className="text-[10px] text-pink-500/80 uppercase tracking-widest font-bold">
          LIVE FEED ACTIVE
        </span>
      </div>
    </div>
  );
}
