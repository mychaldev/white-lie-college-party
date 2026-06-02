import React, { useState } from "react";
import { TourStop, UserTicket } from "../types";
import { Calendar, MapPin, Users, Ticket, AlertCircle, CheckCircle, Flame, Gift } from "lucide-react";

interface TourScheduleProps {
  stops: TourStop[];
  bookedTickets: UserTicket[];
  onSelectStop: (stop: TourStop) => void;
  onJoinWaitlist: (stop: TourStop) => void;
  onViewTicket: (ticket: UserTicket) => void;
}

export default function TourSchedule({
  stops,
  bookedTickets,
  onSelectStop,
  onJoinWaitlist,
  onViewTicket,
}: TourScheduleProps) {
  const [filter, setFilter] = useState<"all" | "available" | "booked">("all");

  const getFilteredStops = () => {
    switch (filter) {
      case "available":
        return stops.filter((s) => !s.soldOut);
      case "booked":
        // only show stops that have corresponding user tickets
        return stops.filter((s) => bookedTickets.some((t) => t.stopId === s.id));
      default:
        return stops;
    }
  };

  const getStopTicket = (stopId: string) => {
    return bookedTickets.find((t) => t.stopId === stopId);
  };

  return (
    <div id="tour-dates-list" className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden grid-pattern">
      {/* Dynamic decorative backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header and Filter Switches */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <span className="text-[10px] font-mono tracking-wider text-pink-500 uppercase font-semibold">
            FALL TOUR LOGISTICS
          </span>
          <h3 className="font-display text-2xl font-bold mt-1 text-zinc-100 flex items-center gap-2">
            Campus Stops & Admissions
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Passes grant entry, access to dynamic spaces & white lie custom tools.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex bg-zinc-900 border border-zinc-800 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`flex-1 md:flex-none text-xs font-mono py-2 px-4 rounded-xl cursor-pointer border-0 transition-all ${
              filter === "all"
                ? "bg-zinc-800 text-pink-500 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            All Dates ({stops.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("available")}
            className={`flex-1 md:flex-none text-xs font-mono py-2 px-4 rounded-xl cursor-pointer border-0 transition-all ${
              filter === "available"
                ? "bg-zinc-850 text-emerald-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Has Tickets ({stops.filter((s) => !s.soldOut).length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("booked")}
            className={`flex-1 md:flex-none text-xs font-mono py-2 px-4 rounded-xl cursor-pointer border-0 transition-all ${
              filter === "booked"
                ? "bg-pink-500/10 text-white font-semibold border-b border-pink-500"
                : "text-zinc-400 hover:text-purple-400"
            }`}
          >
            My Wallet ({bookedTickets.length})
          </button>
        </div>
      </div>

      {/* Tour List Grid */}
      <div className="space-y-4 relative z-10">
        {getFilteredStops().length === 0 ? (
          <div className="text-center py-12 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl">
            <AlertCircle size={28} className="mx-auto text-zinc-600 mb-2" />
            <span className="font-mono text-zinc-500 text-sm block">
              {filter === "booked"
                ? "No secured passes in your wallet yet."
                : "No matching tour dates found in this segment."}
            </span>
            {filter === "booked" && (
              <button
                type="button"
                onClick={() => setFilter("available")}
                className="mt-3 bg-pink-500 hover:bg-pink-600 text-white font-mono text-xs px-4 py-2 rounded-xl cursor-pointer border-0 transition-all"
              >
                Secure Guestlist Passes Now &rarr;
              </button>
            )}
          </div>
        ) : (
          getFilteredStops().map((stop) => {
            const hasTicket = getStopTicket(stop.id);
            const isCriticalRemaining = !stop.soldOut && stop.ticketsRemaining < 100;

            return (
              <div
                key={stop.id}
                className={`bg-zinc-900/50 hover:bg-zinc-900 border rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 transition-all duration-300 relative group overflow-hidden ${
                  stop.soldOut
                    ? "border-zinc-800/40 opacity-75"
                    : isCriticalRemaining
                    ? "border-rose-950 hover:border-pink-500/50 bg-gradient-to-r from-zinc-900 via-rose-950/5 to-zinc-900"
                    : "border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {/* Visual Accent for secured ticket */}
                {hasTicket && (
                  <div className="absolute top-0 right-0 w-2.5 h-full bg-pink-500"></div>
                )}

                {/* Left Area: Date and Location */}
                <div className="flex items-start gap-4">
                  {/* Big Date Block */}
                  <div className="bg-zinc-950 border border-zinc-800 p-2.5 rounded-xl text-center w-16 shrink-0 flex flex-col justify-center items-center">
                    <span className="text-[10px] font-mono text-pink-500 tracking-wider">
                      {stop.date.split(",")[1]?.trim().split(" ")[0]?.toUpperCase() || "OCT"}
                    </span>
                    <span className="text-xl font-display font-bold text-zinc-200 mt-0.5">
                      {stop.date.split(",")[1]?.trim().split(" ")[1] || "31"}
                    </span>
                  </div>

                  {/* College + Venue Information */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-base font-bold text-zinc-100 uppercase tracking-tight">
                        {stop.college}
                      </h4>
                      {stop.soldOut && (
                        <span className="bg-zinc-950 text-zinc-500 text-[9px] font-mono font-bold py-0.5 px-2 rounded border border-zinc-800 uppercase">
                          SOLD OUT
                        </span>
                      )}
                      {!stop.soldOut && isCriticalRemaining && (
                        <span className="bg-rose-950 text-rose-400 text-[9px] font-mono font-bold py-0.5 px-2 rounded border border-red-500/20 uppercase flex items-center gap-0.5 animate-pulse">
                          <Flame size={10} />
                          SELLING FAST
                        </span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-zinc-400 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-pink-500" />
                        {stop.venue} ({stop.city}, {stop.state})
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-zinc-600" />
                        {stop.date.split(",")[0]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Area: Capacity and CTA Button */}
                <div className="flex flex-wrap items-center justify-between md:justify-end gap-x-6 gap-y-3 w-full md:w-auto shrink-0 border-t md:border-t-0 border-zinc-800/40 pt-4 md:pt-0">
                  {/* Tickets and FOMO text info */}
                  <div className="space-y-0.5 text-left md:text-right">
                    <span className="text-[10px] font-mono text-zinc-500 block uppercase">Admissions Status</span>
                    {stop.soldOut ? (
                      <span className="text-xs text-zinc-500 font-mono italic">
                        0 of {stop.totalCapacity} passes remain
                      </span>
                    ) : (
                      <span className={`text-xs font-mono font-bold ${isCriticalRemaining ? "text-rose-400" : "text-zinc-400"}`}>
                        {isCriticalRemaining ? `Only ${stop.ticketsRemaining} left!` : `${stop.ticketsRemaining} passes left`}
                      </span>
                    )}
                    {stop.vipRemaining > 0 && !stop.soldOut && (
                      <span className="text-[9px] font-mono text-amber-500 uppercase block">
                        ✦ VIP Access Upgrades Left
                      </span>
                    )}
                  </div>

                  {/* Actions CTA Selection */}
                  <div className="shrink-0 flex items-center gap-2">
                    {hasTicket ? (
                      <button
                        type="button"
                        onClick={() => onViewTicket(hasTicket)}
                        className="bg-zinc-900 border border-zinc-800 hover:border-pink-500/50 text-pink-400 font-mono text-xs py-2 px-3.5 rounded-xl cursor-pointer transition-all flex items-center gap-1.5"
                      >
                        <CheckCircle size={12} className="text-pink-500" />
                        Show Mobile Pass
                      </button>
                    ) : stop.soldOut ? (
                      <button
                        type="button"
                        onClick={() => onJoinWaitlist(stop)}
                        className="bg-zinc-950 border border-zinc-950 hover:border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 font-mono text-xs py-2 px-3.5 rounded-xl cursor-pointer transition-all"
                      >
                        Join Waitlist &rarr;
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectStop(stop)}
                        className={`font-display font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer transition-all text-center border-0 active:scale-95 flex items-center gap-1.5 ${
                          isCriticalRemaining
                            ? "bg-pink-500 hover:bg-pink-600 text-white shadow-lg shadow-pink-500/10 font-bold"
                            : "bg-zinc-100 hover:bg-white text-zinc-900 font-medium"
                        }`}
                      >
                        <Ticket size={12} />
                        Get Student Pass
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* FOMO banner footer info */}
      <div className="mt-5 border-t border-zinc-800/50 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <Gift size={14} className="text-pink-500" />
          <span>Tickets include free gate markers & neon wristbands.</span>
        </div>
        <div className="text-[11px] font-mono text-pink-500 uppercase tracking-widest font-semibold animate-pulse">
          ⚡ 3 campuses sold out in under 20 minutes!
        </div>
      </div>
    </div>
  );
}
