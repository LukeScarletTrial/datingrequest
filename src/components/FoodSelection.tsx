import { useState } from 'react';
import { motion } from 'motion/react';
import { ChoiceOption } from '../types';
import { ArrowLeft, Check, Sparkles, Plus } from 'lucide-react';

interface FoodSelectionProps {
  selectedFoods: string[];
  foodsPool: ChoiceOption[];
  onAddCustomFood: (newFood: ChoiceOption) => void;
  onToggle: (foodId: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function FoodSelection({
  selectedFoods,
  foodsPool,
  onAddCustomFood,
  onToggle,
  onNext,
  onBack,
}: FoodSelectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmoji, setNewEmoji] = useState('🧁');

  const handleAdd = () => {
    if (!newName.trim()) return;
    const newFood: ChoiceOption = {
      id: 'custom_food_' + Date.now(),
      label: newName.trim(),
      emoji: newEmoji.trim() || '🍩',
      color: 'from-pink-50 to-rose-100 text-rose-950 border-rose-200'
    };
    onAddCustomFood(newFood);
    onToggle(newFood.id);
    setNewName('');
    setNewEmoji('🧁');
    setShowForm(false);
  };
  
  return (
    <div className="flex flex-col w-full max-w-xl mx-auto p-4 select-none">
      
      {/* Step Header */}
      <div className="text-center mb-6">
        <span className="text-xs font-bold text-[#FF1493] uppercase tracking-widest bg-[#FFF5F7] px-3.5 py-1.5 rounded-full border border-[#FFD1DC]">
          Step 2 of 3: The Menu
        </span>
        <h2 className="font-display font-extrabold text-3xl text-stone-900 mt-4 tracking-tight">
          What are we sipping & dining? 🍕🍦
        </h2>
        <p className="text-stone-500 text-sm mt-1 max-w-md mx-auto">
          No perfect date is complete without great snacks or warm food. Select from defaults or add your custom favorites!
        </p>
      </div>

      {/* Grid of tasty food choices */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {foodsPool.map((food) => {
          const isSelected = selectedFoods.includes(food.id);
          return (
            <motion.button
              key={food.id}
              onClick={() => onToggle(food.id)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className={`relative p-4 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer h-32 transition-all duration-300 bg-white ${
                isSelected
                  ? 'border-[#FF69B4] ring-3 ring-[#FFD1DC] font-bold'
                  : 'border-stone-100 hover:border-stone-200'
              }`}
            >
              {/* Highlight Circle behind emoji */}
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-3.5xl mb-2 shadow-xs">
                {food.emoji}
              </div>

              <span className="text-stone-800 text-xs font-display font-semibold tracking-tight">
                {food.label}
              </span>

              {/* Tiny check icon */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-4 h-4 bg-[#FF1493] rounded-full flex items-center justify-center text-white"
                >
                  <Check className="w-2.5 h-2.5 stroke-[4]" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Add custom food option box */}
      <div className="mb-6 bg-[#FFF5F7]/30 border border-dashed border-[#FFD1DC] rounded-2xl p-4">
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-2 flex items-center justify-center gap-2 border border-dashed border-[#FF69B4]/40 hover:border-[#FF1493]/85 text-[#FF1493] text-xs font-semibold rounded-xl bg-white hover:bg-[#FFF5F7] transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Custom Dish or Snack to Menu</span>
          </button>
        ) : (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FF1493] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              <span>Create custom food element</span>
            </h4>
            
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[9px] text-stone-500 font-bold uppercase block mb-1">Emoji Choice</label>
                <input
                  type="text"
                  placeholder="e.g. 🍨"
                  value={newEmoji}
                  onChange={(e) => setNewEmoji(e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-200 text-sm bg-white text-stone-850 text-center font-sans"
                />
              </div>
              <div className="col-span-2">
                <label className="text-[9px] text-stone-500 font-bold uppercase block mb-1">Dish Name</label>
                <input
                  type="text"
                  placeholder="e.g. Salted Caramel Gelato"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-200 text-sm bg-white text-stone-850 font-sans"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setShowForm(false)}
                className="px-3 py-1 border border-stone-200 text-xs text-stone-500 rounded-lg hover:bg-stone-50 cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-4 py-1 bg-[#FF69B4] hover:bg-[#FF1493] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer font-sans"
              >
                Add Option Pool 🎉
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 mt-2">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm font-semibold text-stone-500 hover:text-stone-800 transition-colors py-2 px-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to vibe</span>
        </button>

        <motion.button
          id="btn-next-food"
          disabled={selectedFoods.length === 0}
          onClick={onNext}
          whileHover={selectedFoods.length > 0 ? { scale: 1.04 } : {}}
          whileTap={selectedFoods.length > 0 ? { scale: 0.96 } : {}}
          className={`py-3 px-8 font-display font-bold text-sm rounded-full shadow-md cursor-pointer transition-all duration-200 ${
            selectedFoods.length > 0
              ? 'bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white shadow-[#FF1493]/15 hover:shadow-[#FF1493]/30'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
          }`}
        >
          <span>Choose timing ⏳</span>
        </motion.button>
      </div>
    </div>
  );
}
