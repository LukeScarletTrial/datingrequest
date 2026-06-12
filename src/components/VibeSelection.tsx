import { useState } from 'react';
import { motion } from 'motion/react';
import { ChoiceOption } from '../types';
import { ArrowLeft, Sparkles, Check, Plus } from 'lucide-react';

interface VibeSelectionProps {
  selectedVibe: string;
  vibesPool: ChoiceOption[];
  onAddCustomVibe: (newVibe: ChoiceOption) => void;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function VibeSelection({
  selectedVibe,
  vibesPool,
  onAddCustomVibe,
  onSelect,
  onNext,
  onBack,
}: VibeSelectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newEmoji, setNewEmoji] = useState('✨');
  const [newDesc, setNewDesc] = useState('');

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    const newVibe: ChoiceOption = {
      id: 'custom_vibe_' + Date.now(),
      label: newTitle.trim(),
      emoji: newEmoji.trim() || '✨',
      description: newDesc.trim() || 'Custom curated date design',
      color: 'from-pink-100 to-rose-200 text-pink-900 border-pink-300'
    };
    onAddCustomVibe(newVibe);
    onSelect(newVibe.id);
    setNewTitle('');
    setNewDesc('');
    setNewEmoji('✨');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto p-4 select-none">
      
      {/* Step Info */}
      <div className="text-center mb-6">
        <span className="text-xs font-bold text-[#FF1493] uppercase tracking-widest bg-[#FFF5F7] px-3.5 py-1.5 rounded-full border border-[#FFD1DC]">
          Step 1 of 3: The Ambiance
        </span>
        <h2 className="font-display font-extrabold text-3xl text-stone-900 mt-4 tracking-tight">
          Choose or design our perfect vibe ✨
        </h2>
        <p className="text-stone-500 text-sm mt-1 max-w-md mx-auto">
          Select mechanical presets or craft your custom date theme below!
        </p>
      </div>

      {/* Ambiance Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {vibesPool.map((vibe) => {
          const isSelected = selectedVibe === vibe.id;
          return (
            <motion.button
              key={vibe.id}
              onClick={() => onSelect(vibe.id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-300 flex flex-col justify-between h-40 cursor-pointer overflow-hidden bg-white ${
                isSelected
                  ? 'border-[#FF69B4] ring-4 ring-[#FFD1DC]'
                  : 'border-stone-100 hover:border-stone-200 shadow-xs'
              }`}
            >
              {/* Top-right subtle selected tick */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-3 right-3 w-6 h-6 bg-[#FF1493] rounded-full flex items-center justify-center text-white shadow-xs"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </motion.div>
              )}

              {/* Emoji illustration with light styled bubble */}
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shadow-xs border border-stone-100">
                {vibe.emoji}
              </div>

              {/* Title & Description */}
              <div className="mt-4">
                <h3 className="font-display font-bold text-base text-stone-900">
                  {vibe.label}
                </h3>
                <p className="text-stone-400 text-xs mt-0.5 leading-snug line-clamp-2">
                  {vibe.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic Creation Drawer */}
      <div className="mb-6 bg-[#FFF5F7]/30 border border-dashed border-[#FFD1DC] rounded-2xl p-4">
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-2.5 flex items-center justify-center gap-2 border border-dashed border-[#FF69B4]/40 hover:border-[#FF1493]/85 text-[#FF1493] text-sm font-semibold rounded-xl bg-white hover:bg-[#FFF5F7] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Design a Custom Vibe & Theme</span>
          </button>
        ) : (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FF1493] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              <span>curate custom date setting</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] text-stone-500 font-bold uppercase block mb-1">Emoji Choice</label>
                <input
                  type="text"
                  placeholder="e.g. 🍷"
                  value={newEmoji}
                  onChange={(e) => setNewEmoji(e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-200 text-sm bg-white text-stone-850 text-center"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] text-stone-500 font-bold uppercase block mb-1">Vibe Title</label>
                <input
                  type="text"
                  placeholder="e.g. Cozy Paint & Sip"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-200 text-sm bg-white text-stone-850"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-stone-500 font-bold uppercase block mb-1">Vibe Description</label>
              <input
                type="text"
                placeholder="e.g. Creating art canvases with soft lighting and sweet snacks."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full p-2 rounded-lg border border-stone-200 text-sm bg-white text-stone-850"
              />
            </div>

            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setShowForm(false)}
                className="px-3.5 py-1.5 border border-stone-250 text-xs text-stone-500 rounded-lg hover:bg-stone-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-4 py-1.5 bg-[#FF69B4] hover:bg-[#FF1493] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Add Option Pool 🎉
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-4 mt-2">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm font-semibold text-stone-500 hover:text-stone-800 transition-colors py-2 px-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Change answer</span>
        </button>

        <motion.button
          id="btn-next-vibe"
          disabled={!selectedVibe}
          onClick={onNext}
          whileHover={selectedVibe ? { scale: 1.04 } : {}}
          whileTap={selectedVibe ? { scale: 0.96 } : {}}
          className={`py-3 px-8 font-display font-bold text-sm rounded-full shadow-md cursor-pointer transition-all duration-200 ${
            selectedVibe
              ? 'bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white shadow-[#FF1493]/15 hover:shadow-[#FF1493]/30'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
          }`}
        >
          <span>Next step 🍮</span>
        </motion.button>
      </div>
    </div>
  );
}
