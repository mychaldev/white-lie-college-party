import React, { useState } from "react";
import { presetWhiteLies } from "../tourData";
import { Sparkles, Check, RefreshCw } from "lucide-react";

interface ShirtSimulatorProps {
  onPostLie: (text: string, category: "romance" | "academics" | "party" | "social" | "general") => void;
}

export default function ShirtSimulator({ onPostLie }: ShirtSimulatorProps) {
  const [activeCategory, setActiveCategory] = useState<"romance" | "academics" | "party" | "social" | "general">("romance");
  const [customLie, setCustomLie] = useState("");
  const [selectedPreset, setSelectedPreset] = useState(presetWhiteLies.romance[0]);
  const [inkColor, setInkColor] = useState<"black" | "pink" | "green">("black");
  const [fontStyle, setFontStyle] = useState<"marker" | "hand">("marker");
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const presets = presetWhiteLies[activeCategory];

  const handleCategoryChange = (cat: "romance" | "academics" | "party" | "social" | "general") => {
    setActiveCategory(cat);
    const newPresets = presetWhiteLies[cat];
    setSelectedPreset(newPresets[0]);
    setCustomLie("");
  };

  const getActiveText = () => {
    return customLie.trim() !== "" ? customLie : selectedPreset;
  };

  const handleRandomize = () => {
    const list = presetWhiteLies[activeCategory];
    const randomIndex = Math.floor(Math.random() * list.length);
    setSelectedPreset(list[randomIndex]);
    setCustomLie("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalLie = getActiveText();
    if (!finalLie) return;

    onPostLie(finalLie, activeCategory);
    setCustomLie("");
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  const getInkColorCSS = () => {
    switch (inkColor) {
      case "pink":
        return "text-rose-500 select-none";
      case "green":
        return "text-emerald-400 select-none";
      default:
        return "text-zinc-900 select-none";
    }
  };

  const getFontStyleCSS = () => {
    return fontStyle === "marker" ? "font-marker text-md sm:text-xl tracking-tight" : "font-hand text-2xl sm:text-3xl leading-none";
  };

  return (
    <div id="shirt-generator-card" className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden grid-pattern">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Left Side: 2D Interactive T-Shirt Canvas */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="text-center mb-4">
            <span className="text-xs font-mono tracking-widest text-pink-500 uppercase px-2.5 py-1 bg-pink-500/10 rounded-full border border-pink-500/20">
              CUSTOMIZER
            </span>
            <h3 className="font-display text-xl mt-2 text-zinc-100 font-bold">
              Design Your Tour T-Shirt
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Rule of the Night: You must wear a white tee with your lie
            </p>
          </div>

          {/* Interactive Shirt Frame */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center bg-zinc-900 rounded-2xl p-4 border border-zinc-800/80 shadow-inner group">
            {/* SVG White T-Shirt */}
            <svg
              className="w-full h-full filter drop-shadow-[0_10px_20px_rgba(255,255,255,0.06)]"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Shirt Shadow/Back */}
              <path
                d="M15 28C19 25 24 23 30 22C33 24 37 25 50 25C63 25 67 24 70 22C76 23 81 25 85 28C88 32 89 40 85 45C82 45 79 43 78 40V82C78 85 75 88 70 88H30C25 88 22 85 22 82V40C21 43 18 45 15 45C11 40 12 32 15 28Z"
                fill="#D4D4D8"
              />
              {/* Front Main Fabric Layer */}
              <path
                d="M17 29.5C21 26.5 25 24.5 31 23.5C33 25.5 37 26.5 50 26.5C63 26.5 67 25.5 69 23.5C75 24.5 79 26.5 83 29.5C86 33.5 87 40.5 83.5 44.5C81 44.5 78.5 42.5 77.5 39.5L77 81C77 84 74 86.5 69.5 86.5H30.5C26 86.5 23 84 23 81L22.5 39.5C21.5 42.5 19 44.5 16.5 44.5C13 40.5 14 33.5 17 29.5Z"
                fill="#FAFAFA"
              />
              {/* Collar Detail */}
              <path
                d="M36 24.5C40 28.5 45 29.5 50 29.5C55 29.5 60 28.5 64 24.5C62.5 25.5 57 27 50 27C43 27 37.5 25.5 36 24.5Z"
                fill="#E4E4E7"
              />
              {/* Left Sleeve Stitch */}
              <path d="M22 36L18.5 37.5" stroke="#E4E4E7" strokeWidth="0.5" />
              {/* Right Sleeve Stitch */}
              <path d="M78 36L81.5 37.5" stroke="#E4E4E7" strokeWidth="0.5" />
            </svg>

            {/* Marker Text Container on the Shirt */}
            <div className="absolute w-[150px] sm:w-[170px] text-center px-2 py-1 transform rotate-[-4deg] top-[41%] pointer-events-none select-none max-h-[85px] overflow-hidden flex items-center justify-center">
              <span
                key={getActiveText() + inkColor + fontStyle}
                className={`${getInkColorCSS()} ${getFontStyleCSS()} text-center break-words uppercase font-semibold leading-tight max-w-full animate-fade-in`}
                style={{
                  textShadow:
                    inkColor === "pink"
                      ? "0px 0.5px 0.5px rgba(244,63,94,0.1)"
                      : inkColor === "green"
                      ? "0px 0.5px 0.5px rgba(16,185,129,0.1)"
                      : "0px 0.5px 0.5px rgba(0,0,0,0.15)",
                }}
              >
                "{getActiveText()}"
              </span>
            </div>

            {/* Marker Pen Accent Overlay */}
            <div className="absolute bottom-3 left-3 flex gap-1 items-center bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-zinc-400 border border-zinc-800">
              <div
                className={`w-2 h-2 rounded-full ${
                  inkColor === "black"
                    ? "bg-zinc-900"
                    : inkColor === "pink"
                    ? "bg-pink-500"
                    : "bg-emerald-400"
                }`}
              ></div>
              <span>
                {fontStyle === "marker" ? "Felt Tip Marker" : "Sloppy Pen"}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 text-xs font-mono text-zinc-500">
            <span>Ink Color:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setInkColor("black")}
                className={`w-6 h-6 rounded-full bg-zinc-100 border-2 ${
                  inkColor === "black" ? "border-pink-500 scale-110" : "border-zinc-800"
                } transition-all`}
                title="Marker Solid Black"
              />
              <button
                type="button"
                onClick={() => setInkColor("pink")}
                className={`w-6 h-6 rounded-full bg-pink-500 border-2 ${
                  inkColor === "pink" ? "border-white scale-110" : "border-zinc-900"
                } transition-all`}
                title="Sharpie Pink"
              />
              <button
                type="button"
                onClick={() => setInkColor("green")}
                className={`w-6 h-6 rounded-full bg-emerald-400 border-2 ${
                  inkColor === "green" ? "border-white scale-110" : "border-zinc-900"
                } transition-all`}
                title="Neon Highlight Green"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Configuration Form */}
        <div className="w-full lg:w-1/2">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-zinc-900 p-1.5 rounded-xl border border-zinc-800 mb-4">
            {(["romance", "academics", "party", "social", "general"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`flex-1 text-[11px] font-mono py-1.5 px-1 bg-transparent border-0 rounded-lg capitalize transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-zinc-800 text-pink-500 font-semibold border-b border-pink-500"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Preset Selector */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-mono text-zinc-400">
                Choose a Preset Lie:
              </label>
              <button
                type="button"
                onClick={handleRandomize}
                className="text-[10px] bg-transparent border-0 font-mono text-pink-500 hover:text-pink-400 flex items-center gap-1 cursor-pointer"
                title="Randomize lie from active category"
              >
                <RefreshCw size={10} className="animate-spin-hover" />
                Surprise Me
              </button>
            </div>
            <select
              value={selectedPreset}
              onChange={(e) => {
                setSelectedPreset(e.target.value);
                setCustomLie("");
              }}
              className="w-full bg-zinc-900 text-zinc-200 text-sm py-2 px-3 rounded-xl border border-zinc-800 focus:outline-none focus:border-pink-500/50"
            >
              {presets.map((p, idx) => (
                <option key={idx} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Input */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-mono text-zinc-400">
                Or Write Your Own Custom Lie:
              </label>
              <span className="text-[10px] font-mono text-zinc-600">
                {customLie.length}/60 chars
              </span>
            </div>
            <input
              type="text"
              maxLength={60}
              value={customLie}
              onChange={(e) => {
                setCustomLie(e.target.value);
              }}
              placeholder="e.g., I'm having just one drink"
              className="w-full bg-zinc-900 text-zinc-100 text-sm py-2.5 px-3.5 rounded-xl border border-zinc-800 focus:outline-none focus:border-rose-500/60 placeholder-zinc-600 font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {/* Handwriting choices */}
            <div>
              <span className="block text-[10px] font-mono text-zinc-500 mb-1">Sharpie Script:</span>
              <div className="flex bg-zinc-900 rounded-xl p-1 border border-zinc-800">
                <button
                  type="button"
                  onClick={() => setFontStyle("marker")}
                  className={`flex-1 text-[11px] font-mono py-1 rounded cursor-pointer ${
                    fontStyle === "marker" ? "bg-zinc-800 text-zinc-200 border-0" : "text-zinc-500"
                  }`}
                >
                  Heavy Felt
                </button>
                <button
                  type="button"
                  onClick={() => setFontStyle("hand")}
                  className={`flex-1 text-[11px] font-mono py-1 rounded cursor-pointer ${
                    fontStyle === "hand" ? "bg-zinc-800 text-zinc-200 border-0" : "text-zinc-500"
                  }`}
                >
                  Fine Scribble
                </button>
              </div>
            </div>

            {/* Wear Instructions */}
            <div className="bg-zinc-900/50 rounded-xl border border-zinc-800/40 p-2 text-[10px] leading-relaxed text-zinc-400 flex items-center">
              <Sparkles className="text-pink-500 mr-1.5 shrink-0" size={12} />
              <span>We provide free fabric markers at the entrance door!</span>
            </div>
          </div>

          {/* Form Actions */}
          <form onSubmit={handleSubmit}>
            <button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-medium text-xs sm:text-sm py-3 px-4 rounded-xl border-0 relative overflow-hidden flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 text-center font-display"
            >
              <Sparkles size={16} />
              SUBMIT TO THE WALL OF LIES
            </button>
          </form>

          {/* Real-time Confirmation Toast */}
          {showSuccessToast && (
            <div className="mt-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono p-2.5 rounded-xl flex items-center gap-2 animate-fade-in">
              <Check size={14} className="text-emerald-400" />
              <span>Posted to the public Feed! Watch the reactions roll in.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
