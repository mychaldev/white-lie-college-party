import React, { useState } from "react";
import { TourStop, UserTicket } from "../types";
import { X, ShieldAlert, Sparkles, AlertCircle, CheckCircle, RefreshCw } from "lucide-react";

interface CheckoutModalProps {
  stop: TourStop;
  usernamePreset?: string;
  onClose: () => void;
  onSuccess: (ticket: UserTicket) => void;
}

export default function CheckoutModal({ stop, usernamePreset, onClose, onSuccess }: CheckoutModalProps) {
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [shirtLie, setShirtLie] = useState("");
  const [ticketType, setTicketType] = useState<"GA" | "VIP_ALL_ACCESS">("GA");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [errorText, setErrorText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketCreated, setTicketCreated] = useState<UserTicket | null>(null);

  const calculateFinalPrice = () => {
    const base = stop.price;
    return ticketType === "VIP_ALL_ACCESS" ? base + 35 : base;
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!buyerName.trim()) {
      setErrorText("Please enter your name for the guestlist.");
      return;
    }
    if (!buyerEmail.endsWith(".edu") && !buyerEmail.includes("college") && !buyerEmail.includes("univ")) {
      setErrorText("Warning: Student ID verification required. Enter a .edu or student email address.");
      return;
    }
    if (!shirtLie.trim()) {
      setErrorText("A custom white lie is required to print on your party credential!");
      return;
    }
    if (cardNumber.replace(/\s/g, "").length < 12) {
      setErrorText("Please provide a valid card number.");
      return;
    }

    setIsSubmitting(true);

    // Simulate ticketing server latency
    setTimeout(() => {
      const ticketId = "WLP-" + Math.floor(Math.random() * 900000 + 100000);
      const randomCode = Array.from({ length: 16 }, () =>
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)]
      ).join("");

      const ticket: UserTicket = {
        id: ticketId,
        stopId: stop.id,
        buyerName: buyerName,
        buyerEmail: buyerEmail,
        shirtLie: shirtLie,
        ticketType: ticketType,
        qrCodeValue: `TICKET:${randomCode}:${ticketId}`,
        purchaseDate: new Date().toLocaleDateString(),
      };

      setIsSubmitting(false);
      setTicketCreated(ticket);
    }, 1500);
  };

  return (
    <div id="checkout-overlay" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-black/85 backdrop-blur-md p-4 transition-all">
      <div className="relative bg-zinc-950 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 text-zinc-100 overflow-hidden shadow-2xl">
        {/* Glow behind modal */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-pink-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-zinc-200 p-2.5 rounded-full transition-all cursor-pointer hover:border-pink-500/40"
          title="Close Dialog"
        >
          <X size={16} />
        </button>

        {!ticketCreated ? (
          <div>
            {/* Phase 1: Checkout Form */}
            <div className="mb-5 pr-8">
              <span className="text-[10px] font-mono tracking-wider text-pink-500 uppercase font-semibold">
                EVENT LOGISTICS & GATEWAY
              </span>
              <h3 className="font-display text-2xl font-bold mt-1 tracking-tight">
                Secure Student Pass
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                {stop.college} &mdash; {stop.city}, {stop.state}
              </p>
            </div>

            {/* Warning Alarm Banner */}
            <div className="bg-red-950/30 border border-red-500/20 rounded-xl p-3 mb-5 flex items-start gap-2.5">
              <ShieldAlert className="text-rose-500 shrink-0 mt-0.5 animate-pulse" size={16} />
              <div className="text-[11px] leading-relaxed text-rose-300">
                <span className="font-bold">EXCLUSIVE GATE ENTRANCE POLICY:</span> Everyone must wear a self-customized white T-shirt featuring their chosen white lie. Pass codes are non-transferable and student email validation is enforced.
              </div>
            </div>

            <form onSubmit={handleBook} className="space-y-4">
              {/* Form fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                    Your Full Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="e.g., Sarah Jenkins"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 focus:outline-none focus:border-pink-500/50 text-sm placeholder-zinc-600 font-mono text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                    Student Email (.edu):
                  </label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="e.g., sjenkins@asu.edu"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 focus:outline-none focus:border-pink-500/50 text-sm placeholder-zinc-600 font-mono text-zinc-200"
                  />
                </div>
              </div>

              {/* White Lie Custom text printed on ticket */}
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                  Your Shirt's White Lie (Print on Pass):
                </label>
                <input
                  type="text"
                  required
                  maxLength={65}
                  value={shirtLie}
                  onChange={(e) => setShirtLie(e.target.value)}
                  placeholder="e.g., Only staying for one drink / My phone was dead"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 focus:outline-none focus:border-rose-500/50 text-sm placeholder-zinc-600 font-marker text-rose-400 text-lg uppercase"
                />
              </div>

              {/* Ticket Tier Toggle */}
              <div>
                <span className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                  Choose Ticket Grade:
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTicketType("GA")}
                    className={`p-3 rounded-xl border flex flex-col text-left transition-all relative overflow-hidden cursor-pointer ${
                      ticketType === "GA"
                        ? "bg-pink-500/10 border-pink-500 text-zinc-100"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400"
                    }`}
                  >
                    <span className="text-xs font-bold font-display">General Admission</span>
                    <span className="text-[10px] font-mono text-zinc-500 mt-1">Guaranteed entry. Marker access.</span>
                    <span className="text-xs font-mono font-bold mt-2 text-pink-500 hover:text-pink-400">${stop.price}.00</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTicketType("VIP_ALL_ACCESS")}
                    className={`p-3 rounded-xl border flex flex-col text-left transition-all relative overflow-hidden cursor-pointer ${
                      ticketType === "VIP_ALL_ACCESS"
                        ? "bg-amber-500/10 border-amber-500 text-zinc-100"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400"
                    }`}
                    disabled={stop.vipRemaining <= 0}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs font-bold font-display flex items-center gap-1">
                        VIP Backstage
                      </span>
                      {stop.vipRemaining > 0 ? (
                        <span className="bg-amber-500/20 text-[8px] text-amber-500 font-mono uppercase px-1 rounded border border-amber-500/10 animate-pulse">
                          {stop.vipRemaining} Left
                        </span>
                      ) : (
                        <span className="text-red-500 text-[8px] font-mono uppercase">SOLD OUT</span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 mt-1">
                      Side-stage access, custom white t-shirt & free sharpie bundle included.
                    </span>
                    <span className="text-xs font-mono font-bold mt-2 text-amber-400">${stop.price + 35}.00</span>
                  </button>
                </div>
              </div>

              {/* Credit Card Details */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 space-y-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10.5px] font-mono text-zinc-500">Secured Dummy Billing (Do not enter real credit card)</span>
                </div>
                <div>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="**** **** **** **** (Credit Card #)"
                    value={cardNumber}
                    onChange={(e) => {
                      // format card number nicely
                      const val = e.target.value.replace(/\s/g, "");
                      const matches = val.match(/\d{4,16}/g);
                      const match = (matches && matches[0]) || "";
                      const parts = [];

                      for (let i = 0, len = match.length; i < len; i += 4) {
                        parts.push(match.substring(i, i + 4));
                      }

                      if (parts.length > 0) {
                        setCardNumber(parts.join(" "));
                      } else {
                        setCardNumber(val);
                      }
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-xs placeholder-zinc-700 font-mono text-zinc-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-xs placeholder-zinc-700 font-mono text-zinc-200"
                  />
                  <input
                    type="text"
                    required
                    maxLength={4}
                    placeholder="CVV"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-xs placeholder-zinc-700 font-mono text-zinc-200"
                  />
                </div>
              </div>

              {errorText && (
                <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 p-2.5 rounded-xl text-rose-400 text-xs font-mono">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Submit Checkout */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-display font-bold text-sm py-3.5 rounded-xl text-center flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isSubmitting
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border-0"
                    : "bg-pink-500 hover:bg-pink-600 text-white shadow-lg border-0 hover:shadow-pink-500/20 active:scale-98"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="animate-spin" size={16} />
                    Validating Student ID & Passing Gateway...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Secure Student Pass (${calculateFinalPrice()}.00)
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Phase 2: Checkout Successful Ticket Stub View */
          <div className="flex flex-col items-center py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/25 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 animate-bounce">
              <CheckCircle size={24} />
            </div>
            
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
              TRANSACTION APPROVED &mdash; LIST SECURED
            </span>
            <h3 className="font-display text-xl pb-1 font-bold text-center mt-1 text-zinc-100">
              You're Going To White Lies!
            </h3>
            <p className="text-xs text-zinc-400 text-center max-w-sm mb-6">
              A student admission pass has been sent to <span className="font-mono text-pink-400">{ticketCreated.buyerEmail}</span>. Read delivery instructions carefully!
            </p>

            {/* Concert Ticket Mock Representation */}
            <div id="credential-pass" className="w-full bg-white text-zinc-950 rounded-2xl border-2 border-dashed border-zinc-200 overflow-hidden relative shadow-2xl flex flex-col justify-between">
              
              {/* Outer top border decor */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-500 via-zinc-950 to-pink-500"></div>

              {/* Circular holes for classic ticket feel */}
              <div className="absolute -left-3 top-1/2 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800"></div>
              <div className="absolute -right-3 top-1/2 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800"></div>

              {/* Upper Section */}
              <div className="p-4 sm:p-5 flex justify-between items-start">
                <div className="space-y-1">
                  <span className="px-1.5 py-0.5 bg-black text-white rounded text-[8px] font-mono uppercase font-bold tracking-wider">
                    {ticketCreated.ticketType === "VIP_ALL_ACCESS" ? "VIP ALL ACCESS" : "STUDENT PASS"}
                  </span>
                  <h4 className="font-display text-lg font-bold uppercase tracking-tight mt-1 leading-tight text-neutral-900">
                    DJ REDLOCKS TOUR
                  </h4>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">
                    White Lies College Party
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-zinc-400 block">PASS NUMBER</span>
                  <span className="text-xs font-mono font-bold text-zinc-900">{ticketCreated.id}</span>
                </div>
              </div>

              {/* Event Meta Details */}
              <div className="px-4 sm:px-5 pb-3 grid grid-cols-2 gap-3 text-left border-b border-dashed border-zinc-200">
                <div>
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">COLLEGE RESIDENCE</span>
                  <span className="text-xs font-bold text-zinc-900 truncate leading-tight block">{stop.college}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">EVENT VENUE</span>
                  <span className="text-xs font-bold text-zinc-900 truncate leading-tight block">{stop.venue}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">DATE & TIME</span>
                  <span className="text-xs font-bold text-zinc-900 leading-tight block">{stop.date} @ 9:00 PM</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-zinc-400 block uppercase">ATTENDEE GUEST</span>
                  <span className="text-xs font-bold text-zinc-950 truncate leading-tight block">{ticketCreated.buyerName}</span>
                </div>
              </div>

              {/* White Lie Marker Banner (The heart of the ticket!) */}
              <div className="bg-zinc-50 px-4 sm:px-5 py-4 flex flex-col items-center justify-center border-b border-dashed border-zinc-200 text-center">
                <span className="text-[8.5px] font-mono text-zinc-400 block uppercase tracking-wider">YOUR ENTRY SIGNATURE LIE (ON WHITE TEE)</span>
                <span className="font-marker text-rose-500 font-bold text-lg uppercase tracking-tight mt-1 select-none">
                  "{ticketCreated.shirtLie}"
                </span>
                <span className="text-[9px] font-mono text-zinc-400 block mt-2">
                  * Must be handwritten in sharpie ink physically on your shirt at the gate!
                </span>
              </div>

              {/* Barcode & QR Code Section */}
              <div className="px-5 py-3 bg-zinc-50/50 flex flex-col items-center justify-center gap-2">
                {/* Simulated QR Code Canvas */}
                <div className="w-18 h-18 bg-white border border-zinc-200 p-1 rounded flex items-center justify-center relative shadow-inner">
                  {/* Decorative QR Pattern */}
                  <div className="w-full h-full bg-slate-900 rounded opacity-80" style={{
                    backgroundImage: "radial-gradient(circle, #000 25%, transparent 25%), radial-gradient(circle, #000 25%, transparent 25%)",
                    backgroundSize: "8px 8px",
                    backgroundPosition: "0 0, 4px 4px"
                  }}></div>
                  <div className="absolute top-1.5 left-1.5 w-4 h-4 bg-black rounded"></div>
                  <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-black rounded"></div>
                  <div className="absolute bottom-1.5 left-1.5 w-4 h-4 bg-black rounded"></div>
                </div>
                
                {/* Ticket code */}
                <div className="text-center font-mono space-y-0.5">
                  <span className="text-[8px] text-zinc-400 block">SCAN GATE CODE TO REDEEM PASS</span>
                  <span className="text-[10px] text-zinc-800 font-bold tracking-widest">{ticketCreated.qrCodeValue.split(':')[1]}</span>
                </div>
              </div>
            </div>

            {/* Print Confirmation Actions */}
            <div className="mt-6 flex flex-col w-full gap-2">
              <button
                type="button"
                onClick={() => {
                  onSuccess(ticketCreated);
                  onClose();
                }}
                className="w-full bg-zinc-900 border border-zinc-800 hover:border-pink-500 text-zinc-200 text-xs sm:text-sm font-mono py-2.5 rounded-xl cursor-pointer transition-all active:scale-95"
              >
                Go to Wallet & Show All Tickets
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-pink-500 border-0 hover:bg-pink-600 text-white text-xs sm:text-sm font-display font-semibold py-2.5 rounded-xl cursor-pointer transition-all active:scale-95 text-center"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
