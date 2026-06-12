import { useState } from 'react';
import { motion } from 'motion/react';
import { DatePlannerState, ChoiceOption } from '../types';
import { VIBE_OPTIONS, FOOD_OPTIONS } from '../data';
import { Heart, Copy, Check, RotateCcw, Sparkles, MapPin, Calendar, Utensils } from 'lucide-react';

interface DateTicketProps {
  state: DatePlannerState;
  vibesPool?: ChoiceOption[];
  foodsPool?: ChoiceOption[];
  onReset: () => void;
}

export default function DateTicket({ state, vibesPool = VIBE_OPTIONS, foodsPool = FOOD_OPTIONS, onReset }: DateTicketProps) {
  const [copied, setCopied] = useState(false);

  // Find user-friendly descriptions for stored state ids inside custom pool or default
  const vibeObj = vibesPool.find((v) => v.id === state.vibe) || VIBE_OPTIONS.find((v) => v.id === state.vibe);
  const selectedFoodsLabels = state.foods
    .map((fid) => {
      const found = foodsPool.find((f) => f.id === fid) || FOOD_OPTIONS.find((f) => f.id === fid);
      return found ? `${found.emoji} ${found.label}` : '';
    })
    .filter(Boolean)
    .join(', ');

  // Formulate a beautiful summary message for clipboard copying
  const handleCopyRSVP = () => {
    const destinationText = state.customLocation ? state.customLocation : 'Surprise Rendezvous Point! 🤫';
    const notesText = state.specialRequests ? state.specialRequests : 'none';

    const rsvpText = `💖 IT'S A OFFICIAL DATE! 💖

I just built our dream date roadmap! Here is what we planned:
✨ Ambiance: ${vibeObj?.emoji || '🌸'} ${vibeObj?.label || 'Sweet Date'}
🍽️ Treats: ${selectedFoodsLabels || 'Yummy snacks'}
📅 Date: ${state.date || 'To be decided'}
⏰ Time: ${state.timeSlot || 'Evening'}
📍 Destination: ${destinationText}
💌 Special requests: ${notesText}

💝 PLEDGE: Be ready, whatever! I will make sure we have the absolute best, most unforgettable time ever. Can't wait! 🥰`;

    navigator.clipboard.writeText(rsvpText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto p-4 select-none font-sans">
      
      {/* Header Congratulating */}
      <div className="text-center mb-6">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="inline-block text-4xl mb-2"
        >
          💌
        </motion.div>
        <h2 className="font-display font-black text-3xl text-[#FF1493] tracking-tight">
          Your Ticket is Locked In!
        </h2>
        <p className="text-stone-500 text-xs mt-1">
          Share your custom RSVP text summary with me!
        </p>
      </div>

      {/* TICKET CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        className="relative bg-white rounded-3xl border border-[#FFEDF1] shadow-2xl shadow-pink-500/5 overflow-hidden mb-8"
      >
        {/* Aesthetic top decorative banner */}
        <div className="bg-gradient-to-r from-[#FF69B4] via-[#FF1493] to-[#FF69B4] h-2.5 w-full" />
        
        {/* Ticket Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Boarding Pass Header */}
          <div className="flex items-center justify-between border-b border-dashed border-[#FFD1DC] pb-5">
            <div>
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                Official Invitation Pass
              </span>
              <h3 className="font-display font-extrabold text-xl text-stone-900 mt-0.5">
                GOLDEN COUPLING TICKET 🎫
              </h3>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFF5F7] text-[#FF1493] rounded-full text-xs font-bold font-display border border-[#FFD1DC]/50">
                <Heart className="w-3 h-3 fill-[#FF1493] text-[#FF1493] animate-pulse" />
                <span>CONFIRMED</span>
              </span>
            </div>
          </div>
 
          {/* Core Plan Details Details */}
          <div className="grid grid-cols-2 gap-y-5 gap-x-4">
            
            {/* Vibe Grid Item */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                Ambiance Theme
              </span>
              <div className="flex items-center gap-1.5 text-stone-850">
                <span className="text-xl shrink-0">{vibeObj?.emoji || '✨'}</span>
                <span className="text-xs sm:text-sm font-semibold truncate text-stone-800">
                  {vibeObj?.label || 'Cute Ambiance'}
                </span>
              </div>
            </div>

            {/* DateTime Grid Item */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                Scheduled Date
              </span>
              <div className="flex items-center gap-1.5 text-stone-880">
                <Calendar className="w-4 h-4 text-[#FF69B4] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold truncate text-stone-850">
                  {state.date || 'TBD'}
                </span>
              </div>
            </div>

            {/* Time Grid Item */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                Estimated Time
              </span>
              <div className="flex items-center gap-1.5 text-stone-850">
                <span className="text-sm">⏰</span>
                <span className="text-xs sm:text-sm font-semibold text-stone-800 truncate">
                  {state.timeSlot || 'Dinner Slot'}
                </span>
              </div>
            </div>

            {/* Destination Grid Item */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                Rendezvous Destination
              </span>
              <div className="flex items-center gap-1.5 text-stone-850">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-stone-800 truncate">
                  {state.customLocation || 'Surprise rendezvous! 🤫'}
                </span>
              </div>
            </div>

          </div>

          {/* Custom selected Foods list spans full width */}
          <div className="pt-3 border-t border-stone-50">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1.5">
              Approved Appetizers & Sips
            </span>
            <div className="flex items-center gap-2 bg-stone-50/70 py-2 px-3.5 rounded-xl border border-stone-100">
              <Utensils className="w-3.5 h-3.5 text-[#FF69B4] shrink-0" />
              <span className="text-xs text-stone-700 font-medium truncate">
                {selectedFoodsLabels || 'To be selected on arrival!'}
              </span>
            </div>
          </div>

          {/* Special notes section if exists */}
          {state.specialRequests && (
            <div className="pt-1.5">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1.5">
                Special Directives
              </span>
              <div className="text-xs text-stone-600 bg-amber-50/20 border border-amber-100/45 p-3 rounded-xl italic">
                "{state.specialRequests}"
              </div>
            </div>
          )}

          {/* Ticket Tear-away Dashed Separation */}
          <div className="relative my-2">
            <div className="absolute -left-[33px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFE4E1] border-r border-[#FFD1DC] z-10" />
            <div className="border-t border-dashed border-[#FFD1DC] w-full" />
            <div className="absolute -right-[33px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFE4E1] border-l border-[#FFD1DC] z-10" />
          </div>

          {/* THE HEARTFELT PLEDGE / NOTE */}
          <div className="py-2 text-center bg-[#FFF5F7] border border-[#FFD1DC] p-5 rounded-2xl relative overflow-hidden group">
            {/* Subtle background shining icons */}
            <div className="absolute -right-3 -bottom-3 text-7xl opacity-5 select-none pointer-events-none group-hover:scale-110 transition-transform">
              💝
            </div>
            
            <Heart className="w-5 h-5 text-[#FF69B4] fill-[#FFD1DC] mx-auto mb-2 animate-bounce" />
            
            <p className="font-handwritten text-3xl text-[#FF1493] font-bold tracking-wide">
              Be ready, whatever!
            </p>
            
            <p className="text-stone-500 font-sans text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
              No matter what coordinates we visit, or what we crave, I pledge to buy the flowers, keep the vibes warm, and bring a massive smile. Just be ready! 🥰
            </p>
          </div>

          {/* Barcode & Signature Design panel */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-4">
            {/* Cute mini hand signature */}
            <div className="text-left font-handwritten">
              <span className="text-[10px] font-sans font-bold text-stone-400 uppercase block tracking-wider">
                Approved Partner Code
              </span>
              <span className="text-2xl font-bold text-stone-850 rotate-[-1deg] block mt-0.5 animate-pulse">
                Always & Forever ✨
              </span>
            </div>

            {/* Stylized custom CSS barcode */}
            <div className="flex flex-col items-center sm:items-end">
              <div className="flex gap-[1.5px] h-8 items-end opacity-75">
                {[2, 4, 1, 3, 1, 4, 2, 1, 3, 2, 1, 1, 3, 4, 1, 2, 2, 1, 3, 1, 2].map((w, idx) => (
                  <div
                    key={idx}
                    className="bg-stone-800 rounded-xs"
                    style={{ width: `${w}px`, height: idx % 3 === 0 ? '100%' : '80%' }}
                  />
                ))}
              </div>
              <span className="text-[8px] font-mono text-stone-400 mt-1 block">
                LOVE-DATE-2026-612
              </span>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Action Buttons Deck */}
      <div className="flex flex-col sm:flex-row gap-3">
        
        {/* Copy To Clipboard Button */}
        <motion.button
          id="btn-copy-ticket"
          onClick={handleCopyRSVP}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex-1 py-4 px-6 font-display font-bold text-sm rounded-full shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
            copied
              ? 'bg-emerald-500 text-white shadow-emerald-500/15'
              : 'bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white hover:from-[#FF1493] hover:to-[#FF69B4] shadow-[#FF1493]/15'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-white stroke-[3] animate-pulse" />
              <span>RSVP Copied! Send it! 💌</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-pink-100" />
              <span>Copy Plan RSVP for Chat</span>
            </>
          )}
        </motion.button>

        {/* Change Plan / Reset Details Button */}
        <button
          onClick={onReset}
          className="py-4 px-5 bg-stone-50 hover:bg-stone-100 text-stone-500 hover:text-stone-700 rounded-full border border-stone-200 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Edit Plan</span>
        </button>

      </div>
      
    </div>
  );
}
