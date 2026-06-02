import React, { useState } from "react";
import { CampusVote } from "../types";
import { Flame, Sparkles, Plus, AlertCircle, Check } from "lucide-react";

interface HypeVotingPollProps {
  candidates: CampusVote[];
  onVote: (id: string) => void;
  onAddCandidate: (collegeName: string) => void;
}

export default function HypeVotingPoll({ candidates, onVote, onAddCandidate }: HypeVotingPollProps) {
  const [newCollegeName, setNewCollegeName] = useState("");
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [addError, setAddError] = useState("");
  const [votedTotal, setVotedTotal] = useState(2385); // base total mock votes

  const handleVoteClick = (id: string) => {
    if (votedIds.includes(id)) return; // already voted for this in this session
    onVote(id);
    setVotedIds([...votedIds, id]);
    setVotedTotal((prev) => prev + 1);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");

    const name = newCollegeName.trim();
    if (!name) return;

    if (name.length < 4) {
      setAddError("Invalid name. Please enter the full name of your college/university.");
      return;
    }

    // Check if duplicate case-insensitive
    const exists = candidates.some((c) => c.college.toLowerCase() === name.toLowerCase());
    if (exists) {
      setAddError(`${name} is already in the contenders list! Scroll up to vote with one-click.`);
      return;
    }

    onAddCandidate(name);
    setNewCollegeName("");
  };

  // Find max votes to render proportional progress bars nicely
  const maxVotes = Math.max(...candidates.map((c) => c.votes), 1);

  return (
    <div id="campus-hype-poll" className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden grid-pattern">
      {/* Visual neon corner flare */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mb-6">
        <span className="text-[10px] font-mono tracking-wider text-pink-500 uppercase font-semibold">
          LOBBY YOUR CAMPUS (FALL PART 2)
        </span>
        <h3 className="font-display text-2xl font-bold mt-1 text-zinc-100 flex items-center gap-1.5">
          Demand DJ Redlocks At Your School <Flame size={20} className="text-pink-500 animate-pulse" />
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Currently planning the second leg of the college tour. Contenders with the highest volume of votes get scheduled next.
        </p>
      </div>

      {/* Tally banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 flex justify-between items-center mb-5 text-xs font-mono text-zinc-400">
        <span>COLLECTIVE VOTES COUNTED</span>
        <span className="text-white font-bold">{votedTotal.toLocaleString()} VOTES</span>
      </div>

      {/* Contestants List */}
      <div className="space-y-4 mb-6">
        {candidates
          .sort((a, b) => b.votes - a.votes)
          .map((item, idx) => {
            const percentage = Math.round((item.votes / maxVotes) * 100);
            const userHasVoted = votedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="bg-zinc-900/30 border border-zinc-900/70 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden group hover:border-zinc-800 transition-all"
              >
                {/* Micro scale background progress gauge representing vote volume */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-pink-500/5 group-hover:bg-pink-500/10 transition-all duration-700 pointer-events-none"
                  style={{ width: `${percentage}%` }}
                ></div>

                {/* Left side details */}
                <div className="space-y-1 z-10 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-pink-500 font-bold bg-pink-500/10 px-1.5 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                    <h4 className="font-display font-bold text-sm tracking-tight text-zinc-200">
                      {item.college}
                    </h4>
                  </div>
                  
                  {/* Progress stats bar */}
                  <div className="flex items-center gap-3 w-full pr-4">
                    <div className="flex-1 bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-850">
                      <div
                        className="bg-pink-500 h-full rounded-full transition-all duration-700 shadow-md shadow-pink-500/20"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10.5px] text-zinc-400 shrink-0 w-12 text-right">
                      {item.votes.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Right side vote action */}
                <div className="shrink-0 flex items-center justify-end z-10">
                  <button
                    type="button"
                    onClick={() => handleVoteClick(item.id)}
                    disabled={userHasVoted}
                    className={`w-full sm:w-auto text-xs font-mono py-2 px-4 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
                      userHasVoted
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-zinc-100 hover:bg-white text-zinc-900 border-0 font-medium"
                    }`}
                  >
                    {userHasVoted ? (
                      <>
                        <Check size={12} />
                        Voted Secured
                      </>
                    ) : (
                      <>
                        <Sparkles size={11} className="text-pink-500" />
                        Upvote Campus
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
      </div>

      {/* Suggest a new School Form */}
      <div className="border-t border-zinc-800/60 pt-5">
        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
          Don't see your school listed? Write it in:
        </label>
        <form onSubmit={handleAddSubmit} className="flex gap-2">
          <input
            type="text"
            required
            value={newCollegeName}
            onChange={(e) => {
              setNewCollegeName(e.target.value);
              setAddError("");
            }}
            placeholder="e.g., Texas A&M University"
            className="flex-1 bg-zinc-900 text-zinc-100 text-xs py-2.5 px-3.5 rounded-xl border border-zinc-800 focus:outline-none focus:border-rose-500/60 placeholder-zinc-650 font-mono"
          />
          <button
            type="submit"
            className="bg-pink-500 hover:bg-pink-600 text-white font-mono text-xs px-4 py-2.5 rounded-xl border-0 flex items-center justify-center gap-1 cursor-pointer transition-all active:scale-95 text-center shrink-0"
          >
            <Plus size={14} />
            Lobby School
          </button>
        </form>

        {addError && (
          <div className="mt-2.5 flex items-start gap-1.5 bg-red-500/10 border border-red-500/20 p-2.5 rounded-xl text-rose-400 text-xs font-mono">
            <AlertCircle size={13} className="shrink-0 mt-0.5" />
            <span>{addError}</span>
          </div>
        )}
      </div>
    </div>
  );
}
