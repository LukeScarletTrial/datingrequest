import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DATE_PRESETS } from '../data';
import { ArrowLeft, Calendar, Clock, MapPin, Sparkles, Pencil, Plus } from 'lucide-react';

interface DateTimeSelectionProps {
  selectedDateVal: string;
  selectedTimeSlotVal: string;
  customLocationVal: string;
  specialRequestsVal: string;
  timesPool: { value: string; label: string; emoji: string }[];
  locationsPool: string[];
  onAddCustomTime: (newTime: { value: string; label: string; emoji: string }) => void;
  onAddCustomLocation: (newLocation: string) => void;
  
  onStateUpdate: (updates: {
    date: string;
    timeSlot: string;
    customLocation: string;
    specialRequests: string;
  }) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function DateTimeSelection({
  selectedDateVal,
  selectedTimeSlotVal,
  customLocationVal,
  specialRequestsVal,
  timesPool,
  locationsPool,
  onAddCustomTime,
  onAddCustomLocation,
  onStateUpdate,
  onNext,
  onBack,
}: DateTimeSelectionProps) {
  // Local state for toggling custom date selection
  const [useCustomCalendar, setUseCustomCalendar] = useState(
    selectedDateVal !== '' && !DATE_PRESETS.some((preset) => preset.value === selectedDateVal)
  );

  // States for adding custom times and locations
  const [showTimeForm, setShowTimeForm] = useState(false);
  const [newTimeLabel, setNewTimeLabel] = useState('');
  const [newTimeEmoji, setNewTimeEmoji] = useState('⏰');

  const [showLocForm, setShowLocForm] = useState(false);
  const [newLocName, setNewLocName] = useState('');

  const handlePresetDateSelect = (value: string) => {
    if (value === 'custom') {
      setUseCustomCalendar(true);
      onStateUpdate({
        date: '', // clear so they pick a real date
        timeSlot: selectedTimeSlotVal,
        customLocation: customLocationVal,
        specialRequests: specialRequestsVal
      });
    } else {
      setUseCustomCalendar(false);
      const preset = DATE_PRESETS.find((p) => p.value === value);
      onStateUpdate({
        date: preset ? preset.label : value,
        timeSlot: selectedTimeSlotVal,
        customLocation: customLocationVal,
        specialRequests: specialRequestsVal
      });
    }
  };

  const handleAddLocalTime = () => {
    if (!newTimeLabel.trim()) return;
    const item = {
      value: 'custom_time_' + Date.now(),
      label: newTimeLabel.trim(),
      emoji: newTimeEmoji.trim() || '⏰'
    };
    onAddCustomTime(item);
    onStateUpdate({
      date: selectedDateVal,
      timeSlot: item.label,
      customLocation: customLocationVal,
      specialRequests: specialRequestsVal
    });
    setNewTimeLabel('');
    setNewTimeEmoji('⏰');
    setShowTimeForm(false);
  };

  const handleAddLocalLocation = () => {
    if (!newLocName.trim()) return;
    onAddCustomLocation(newLocName.trim());
    onStateUpdate({
      date: selectedDateVal,
      timeSlot: selectedTimeSlotVal,
      customLocation: newLocName.trim(),
      specialRequests: specialRequestsVal
    });
    setNewLocName('');
    setShowLocForm(false);
  };

  const isFormComplete = selectedDateVal && selectedTimeSlotVal;

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto p-4 select-none font-sans">
      
      {/* Header */}
      <div className="text-center mb-6">
        <span className="text-xs font-bold text-[#FF1493] uppercase tracking-widest bg-[#FFF5F7] px-3.5 py-1.5 rounded-full border border-[#FFD1DC]">
          Step 3 of 3: The Details
        </span>
        <h2 className="font-display font-extrabold text-3xl text-stone-900 mt-4 tracking-tight">
          When shall we escape? 🗓️
        </h2>
        <p className="text-stone-500 text-sm mt-1 max-w-md mx-auto">
          Pick your preferred day, time, and custom locations. Let's customize everything!
        </p>
      </div>

      <div className="space-y-6">
        
        {/* SECTION 1: Date Picker Presets */}
        <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-xs">
          <label className="flex items-center gap-2 text-sm font-semibold text-stone-800 mb-3">
            <Calendar className="w-4 h-4 text-[#FF69B4]" />
            <span>Which day works best?</span>
          </label>

          {!useCustomCalendar ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DATE_PRESETS.map((preset) => {
                const isSelected = selectedDateVal === preset.label || 
                  (preset.value === 'custom' && useCustomCalendar);
                return (
                  <button
                    key={preset.value}
                    onClick={() => handlePresetDateSelect(preset.value)}
                    className={`p-3 text-left rounded-xl border text-sm transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#FF69B4] bg-[#FFF5F7]/40 font-semibold text-[#FF1493] ring-2 ring-[#FFD1DC]'
                        : 'border-stone-100 hover:border-stone-200 text-stone-700 bg-stone-50/20'
                    }`}
                  >
                    <div className="font-semibold text-stone-900">{preset.label}</div>
                    <div className="text-stone-400 text-xs font-normal mt-0.5">{preset.desc}</div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-500">Select a specific date:</span>
                <button
                  onClick={() => handlePresetDateSelect('this_saturday')}
                  className="text-xs text-[#FF1493] font-bold hover:underline cursor-pointer"
                >
                  Show quick presets
                </button>
              </div>
              <input
                type="date"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val) {
                    // format date prettily
                    const formatted = new Date(val).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'short',
                      day: 'numeric',
                    });
                    onStateUpdate({
                      date: formatted,
                      timeSlot: selectedTimeSlotVal,
                      customLocation: customLocationVal,
                      specialRequests: specialRequestsVal
                    });
                  }
                }}
                className="w-full p-3 rounded-xl border border-stone-200 focus:border-[#FF69B4] focus:outline-hidden text-sm bg-stone-50/40 text-stone-900"
              />
            </div>
          )}
        </div>

        {/* SECTION 2: Preferred Time */}
        <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-xs">
          <label className="flex items-center gap-2 text-sm font-semibold text-stone-800 mb-3">
            <Clock className="w-4 h-4 text-[#FF69B4]" />
            <span>Select the perfect time slot:</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {timesPool.map((slot) => {
              const isSelected = selectedTimeSlotVal === slot.label;
              return (
                <button
                  key={slot.value}
                  onClick={() => onStateUpdate({
                    date: selectedDateVal,
                    timeSlot: slot.label,
                    customLocation: customLocationVal,
                    specialRequests: specialRequestsVal
                  })}
                  className={`p-3 rounded-xl border text-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'border-[#FF69B4] bg-[#FFF5F7]/40 font-semibold text-[#FF1493] ring-2 ring-[#FFD1DC]'
                      : 'border-stone-100 hover:border-stone-200 text-stone-700 bg-stone-50/20'
                  }`}
                >
                  <span>{slot.emoji}</span>
                  <span className="truncate">{slot.label.split(' (')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Inline custom time entry */}
          <div className="mt-3 bg-[#FFF5F7]/30 border border-dashed border-[#FFD1DC] rounded-xl p-3">
            {!showTimeForm ? (
              <button
                onClick={() => setShowTimeForm(true)}
                className="w-full py-1.5 flex items-center justify-center gap-1.5 border border-dashed border-[#FF69B4]/30 hover:border-[#FF1493]/80 text-[#FF1493] text-xs font-semibold rounded-lg bg-white cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Custom Time Offer</span>
              </button>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Emoji"
                    value={newTimeEmoji}
                    onChange={(e) => setNewTimeEmoji(e.target.value)}
                    className="p-1.5 rounded-md border border-stone-200 text-xs text-center"
                  />
                  <input
                    type="text"
                    placeholder="e.g. Midnight stargaze (11:30 PM)"
                    value={newTimeLabel}
                    onChange={(e) => setNewTimeLabel(e.target.value)}
                    className="p-1.5 rounded-md border border-stone-200 text-xs col-span-2"
                  />
                </div>
                <div className="flex justify-end gap-1.5">
                  <button
                    onClick={() => setShowTimeForm(false)}
                    className="px-2.5 py-1 text-[10px] border border-stone-250 rounded-md hover:bg-stone-50 text-stone-500 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddLocalTime}
                    className="px-3 py-1 bg-[#FF69B4] hover:bg-[#FF1493] text-white text-[10px] font-bold rounded-md cursor-pointer"
                  >
                    Save Time Slot
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: Custom Location Ideas & Special Heartfelt Notes */}
        <div className="bg-white p-5 rounded-2xl border border-stone-100 shadow-xs space-y-4">
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Where are we going? (Optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. My favorite rooftop, Cozy Diner, or Surprise Me!"
              value={customLocationVal}
              onChange={(e) => onStateUpdate({
                date: selectedDateVal,
                timeSlot: selectedTimeSlotVal,
                customLocation: e.target.value,
                specialRequests: specialRequestsVal
              })}
              className="w-full p-3 rounded-xl border border-stone-200 focus:border-[#FF69B4] focus:outline-hidden text-sm bg-stone-50/20 text-stone-900"
            />

            {/* Quick Presets & Custom Added Locations selector */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['✨ Surprise Me!', '☕ Cute Local Cafe', '🌿 Botanical Gardens', '🍷 Fine Italian Bistro', ...locationsPool].map((loc) => {
                const isActive = customLocationVal === loc;
                return (
                  <button
                    key={loc}
                    onClick={() => onStateUpdate({
                      date: selectedDateVal,
                      timeSlot: selectedTimeSlotVal,
                      customLocation: loc,
                      specialRequests: specialRequestsVal
                    })}
                    className={`text-[10px] font-medium py-1 px-2.5 rounded-full border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#FFF5F7] border-[#FF69B4] text-[#FF1493] font-semibold'
                        : 'bg-stone-50 border-stone-200 text-stone-500 hover:text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>

            {/* Custom Location adder form */}
            <div className="mt-2.5 bg-[#FFF5F7]/30 border border-dashed border-[#FFD1DC] rounded-xl p-2.5">
              {!showLocForm ? (
                <button
                  onClick={() => setShowLocForm(true)}
                  className="w-full py-1 text-[10px] text-stone-500 hover:text-[#FF1493] font-medium flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3" />
                  <span>Recommend custom venue suggestion</span>
                </button>
              ) : (
                <div className="space-y-1.5">
                  <input
                    type="text"
                    placeholder="Venue name (e.g. Golden Gate Park Rooftop)"
                    value={newLocName}
                    onChange={(e) => setNewLocName(e.target.value)}
                    className="w-full p-1.5 rounded-md border border-stone-200 text-xs bg-white text-stone-850"
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      onClick={() => setShowLocForm(false)}
                      className="px-2 py-0.5 text-[9px] border border-stone-200 rounded-md hover:bg-stone-50 text-stone-500 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddLocalLocation}
                      className="px-3 py-0.5 bg-[#FF69B4] text-white text-[9px] font-bold rounded-md cursor-pointer"
                    >
                      Add Suggestion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">
              <Pencil className="w-3.5 h-3.5 text-[#FF69B4]" />
              <span>Special requests, outfits, or strict rules? (Optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Bring your best jacket; Wear sneakers; I want boba tea!"
              value={specialRequestsVal}
              onChange={(e) => onStateUpdate({
                date: selectedDateVal,
                timeSlot: selectedTimeSlotVal,
                customLocation: customLocationVal,
                specialRequests: e.target.value
              })}
              className="w-full p-3 rounded-xl border border-stone-200 focus:border-[#FF69B4] focus:outline-hidden text-sm bg-stone-50/20 text-stone-900 resize-none"
            />
          </div>
        </div>

      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 mt-8 font-sans">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm font-semibold text-stone-500 hover:text-stone-800 transition-colors py-2 px-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to food</span>
        </button>

        <motion.button
          id="btn-lock-details"
          disabled={!isFormComplete}
          onClick={onNext}
          whileHover={isFormComplete ? { scale: 1.04 } : {}}
          whileTap={isFormComplete ? { scale: 0.96 } : {}}
          className={`py-3.5 px-8 font-display font-extrabold text-sm rounded-full shadow-lg cursor-pointer transition-all duration-200 ${
            isFormComplete
              ? 'bg-gradient-to-r from-[#FF69B4] to-[#FF1493] hover:from-[#FF1493] hover:to-[#FF69B4] text-white shadow-[#FF1493]/20'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none border-0'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span>Lock it in! 🔒</span>
            <Sparkles className="w-4 h-4" />
          </div>
        </motion.button>
      </div>

    </div>
  );
}
