import React, { useState, useEffect } from "react";
import { djMOCKMixes } from "../tourData";
import { Play, Pause, Disc, Heart, SkipForward, Volume2, Music, Radio } from "lucide-react";

export default function DJProfileMusic() {
  const [currentMixIdx, setCurrentMixIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30); // starts at 30%
  const [likedMixes, setLikedMixes] = useState<number[]>([]);
  const [volume, setVolume] = useState(80);

  const activeMix = djMOCKMixes[currentMixIdx];

  // Setlist of songs in active mix for high accuracy
  const playLists: Record<number, string[]> = {
    0: [
      "DJ Redlocks - Sincere Opening (Intro Mix)",
      "ACRAZE vs DJ Redlocks - Do It To It (Gatecrasher Edit)",
      "DJ Redlocks - Lies & Alibis (Original Vocal Bootleg)",
      "Mochakk - Jealous (DJ Redlocks VIP Dub)"
    ],
    1: [
      "DJ Redlocks - Tech House Overlords (Vocal Edit)",
      "Fisher vs Redlocks - Losing It In Austin (Mashup)",
      "DJ Redlocks - Underground Diaries (Groove Section)",
      "John Summit - Where You Are (Redlocks Techno Redux)"
    ],
    2: [
      "DJ Redlocks - Freshman Energy (Opening Hype)",
      "Fred again.. vs Redlocks - Rumble the Warehouse (Dub)",
      "DJ Redlocks - One More Drink (Sharpie Anthem)",
      "Dom Dolla - Rhyme Dust (Redlocks Acid House Flip)"
    ]
  };

  const activeTracks = playLists[currentMixIdx] || [];

  // Simulate audio track progression when active
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return p + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLikeMix = (id: number) => {
    if (likedMixes.includes(id)) {
      setLikedMixes(likedMixes.filter((li) => li !== id));
    } else {
      setLikedMixes([...likedMixes, id]);
    }
  };

  return (
    <div id="dj-profile-soundboard" className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden grid-pattern">
      {/* Decorative accent */}
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Profile Info */}
      <div className="flex flex-col md:flex-row gap-6 items-start pb-6 border-b border-zinc-800/60 mb-6">
        <div className="w-20 h-20 bg-zinc-900 border border-zinc-800/80 rounded-2xl flex items-center justify-center relative shrink-0 overflow-hidden shadow-inner group">
          {/* Animated vinyl disc */}
          <Disc
            className={`text-pink-500 w-12 h-12 ${isPlaying ? "animate-spin" : ""}`}
            style={{ animationDuration: "3s" }}
          />
          <div className="absolute inset-4 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-950">
            <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div>
          </div>
        </div>

        <div className="space-y-1.5 text-left">
          <span className="text-[10px] font-mono tracking-wider text-pink-500 uppercase font-semibold">
            THE ARTIST PROBE
          </span>
          <h3 className="font-display text-2xl font-bold text-zinc-100 leading-tight">
            Meet DJ Redlocks
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
            Emerging from the warehouse scene, DJ Redlocks blends hard-hitting Bass House with retro underground hooks. He created the "White Lies" tour as a conceptual statement: tearing down online facades and bringing raw, honest, unfiltered energy back to college club floors.
          </p>
        </div>
      </div>

      {/* Hype Mixes Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {djMOCKMixes.map((mix, idx) => {
          const isSelected = idx === currentMixIdx;
          const isLiked = likedMixes.includes(idx);

          return (
            <div
              key={mix.id}
              onClick={() => {
                setCurrentMixIdx(idx);
                setProgress(Math.floor(Math.random() * 40));
                setIsPlaying(false);
              }}
              className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all flex flex-col justify-between h-32 relative group overflow-hidden ${
                isSelected
                  ? "bg-zinc-900 border-pink-500/60 text-zinc-100"
                  : "bg-zinc-900/30 border-zinc-900/80 text-zinc-400 hover:border-zinc-800"
              }`}
            >
              <div>
                <span className="text-[9px] font-mono text-zinc-500 tracking-wider font-semibold block">
                  {mix.genre.toUpperCase()}
                </span>
                <h4 className="font-display font-medium text-[11.5px] text-zinc-200 mt-1 uppercase tracking-tight leading-snug group-hover:text-pink-400 transition-colors">
                  {mix.title}
                </h4>
              </div>

              <div className="flex justify-between items-center mt-4">
                <span className="text-[10px] font-mono text-zinc-500">
                  {mix.duration} mins
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLikeMix(idx);
                  }}
                  className={`bg-transparent border-0 cursor-pointer p-1.5 rounded-full ${
                    isLiked ? "text-pink-500 bg-pink-500/10" : "text-zinc-600 hover:text-pink-400"
                  } transition-all`}
                >
                  <Heart size={14} fill={isLiked ? "#ec4899" : "none"} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Media Player Console Deck */}
      <div id="media-deck-dashboard" className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5">
          {/* Deck Left: Mix Core and controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1">
            {/* Play/Pause Button */}
            <button
              onClick={handleTogglePlay}
              type="button"
              className={`w-14 h-14 rounded-full border-0 flex items-center justify-center cursor-pointer transition-all active:scale-95 shrink-0 self-center ${
                isPlaying
                  ? "bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20"
                  : "bg-pink-500 hover:bg-pink-600 text-white shadow-lg shadow-pink-500/20"
              }`}
              title={isPlaying ? "Pause Tape" : "Spin Tape"}
              aria-label={isPlaying ? "Pause Tape" : "Spin Tape"}
            >
              {isPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" className="ml-0.5" />}
            </button>

            {/* Title & Duration Timeline */}
            <div className="flex-1 space-y-2 text-left">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-pink-500 uppercase font-semibold">
                  NOW REELING ON THE DECK
                </span>
                <h4 className="font-display font-bold text-sm tracking-tight text-zinc-100 uppercase mt-0.5">
                  {activeMix.title}
                </h4>
              </div>

              {/* Progress seeker slider */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-zinc-500">
                  {Math.floor((Number(activeMix.duration.split(":")[0]) * progress) / 100)}m
                </span>
                <div className="flex-1 bg-zinc-950 h-1.5 rounded-full relative overflow-hidden border border-zinc-800/80">
                  <div
                    className="bg-pink-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">
                  {activeMix.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Deck Right: EQ Audio Spectrum Visualizer */}
          <div className="flex items-center justify-center lg:justify-end gap-3 shrink-0 h-14 w-full lg:w-44 border-t lg:border-t-0 border-zinc-800 pt-4 lg:pt-0">
            {/* EQ graphic bars */}
            <div className="flex items-end justify-center gap-[3px] h-10 w-32 border-b border-zinc-800 pb-1 px-1">
              {Array.from({ length: 12 }).map((_, idx) => {
                // Generate arbitrary fluctuating heights or set transition heights
                const randomDelay = Math.random() * 0.5;
                const randomDuration = 0.5 + Math.random() * 0.6;
                const activeHeight = ["h-4", "h-6", "h-8", "h-10", "h-5", "h-7", "h-9", "h-3"][idx % 8];

                return (
                  <div
                    key={idx}
                    className={`w-[6px] shrink-0 bg-pink-500 rounded-t-sm transition-all duration-300 ${
                      isPlaying ? `${activeHeight} animate-pulse` : "h-[3px] bg-zinc-800"
                    }`}
                    style={
                      isPlaying
                        ? {
                            animationDelay: `${randomDelay}s`,
                            animationDuration: `${randomDuration}s`,
                          }
                        : undefined
                    }
                  ></div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic mix layout and details */}
        <div className="mt-5 pt-4 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Volume dial */}
          <div className="flex items-center gap-2.5 text-xs text-zinc-500 font-mono">
            <Volume2 size={13} className="text-zinc-400" />
            <span>Mixer Gain:</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="accent-pink-500 bg-zinc-950 h-1 rounded-full cursor-pointer w-20 appearance-none border border-zinc-800"
              title="Mixer Level"
            />
            <span className="text-zinc-400 w-8">{volume}%</span>
          </div>

          {/* Upvotes Counter */}
          <div className="flex items-center gap-2 text-[10.5px] font-mono text-zinc-500">
            <Music size={13} className="text-pink-500" />
            <span>Estimated Audience listening:</span>
            <span className="text-zinc-300 font-bold">{activeMix.listens} clubbers</span>
          </div>
        </div>

        {/* Live tracklist layout */}
        <div className="mt-4 bg-zinc-950 rounded-xl p-3 border border-zinc-900/80">
          <span className="text-[9.5px] font-mono text-zinc-500 tracking-wider uppercase block mb-1.5 text-left">
            Active Set Timeline & Cueing
          </span>
          <div className="space-y-1.5">
            {activeTracks.map((song, sIdx) => {
              const isSongActive = isPlaying && progress >= (sIdx * 25) && progress < ((sIdx + 1) * 25);
              return (
                <div
                  key={sIdx}
                  className={`flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg font-mono transition-all ${
                    isSongActive
                      ? "bg-pink-500/10 text-pink-400 font-bold border-l-2 border-pink-500"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span className="truncate pr-4 flex items-center gap-1.5">
                    <span className="text-[10px] text-zinc-600">0{sIdx + 1}.</span>
                    {song}
                  </span>
                  <span className="text-[10px] text-zinc-600 shrink-0">
                    {isSongActive ? "SPINNING" : "CUE"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
