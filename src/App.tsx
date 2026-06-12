import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DateStep, DatePlannerState, ChoiceOption } from './types';
import FloatingHearts from './components/FloatingHearts';
import ProposalAsk from './components/ProposalAsk';
import YesCelebration from './components/YesCelebration';
import VibeSelection from './components/VibeSelection';
import FoodSelection from './components/FoodSelection';
import DateTimeSelection from './components/DateTimeSelection';
import DateTicket from './components/DateTicket';
import { Heart, Sparkles, Wifi } from 'lucide-react';
import { VIBE_OPTIONS, FOOD_OPTIONS, TIME_PRESETS } from './data';
import {
  getClientIp,
  loadProposalByIp,
  saveProposalByIp,
  loadCustomSelectionsByIp,
  saveCustomSelectionsByIp
} from './lib/dbService';

const INITIAL_PLANNER_STATE: DatePlannerState = {
  agreed: false,
  vibe: '',
  activities: [],
  foods: [],
  date: '',
  timeSlot: '',
  customLocation: '',
  specialRequests: '',
};

export default function App() {
  const [step, setStep] = useState<DateStep>('ask');
  const [userIp, setUserIp] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Choice custom pools
  const [vibesPool, setVibesPool] = useState<ChoiceOption[]>(VIBE_OPTIONS);
  const [foodsPool, setFoodsPool] = useState<ChoiceOption[]>(FOOD_OPTIONS);
  const [timesPool, setTimesPool] = useState<{ value: string; label: string; emoji: string }[]>(TIME_PRESETS);
  const [locationsPool, setLocationsPool] = useState<string[]>([]);

  const [plannerState, setPlannerState] = useState<DatePlannerState>(() => {
    // Attempt local storage recall so we remember if we locked a date!
    const saved = localStorage.getItem('date_proposal_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return INITIAL_PLANNER_STATE;
  });

  // Load customization data & proposals by IP on start
  useEffect(() => {
    async function fetchCloudData() {
      try {
        const ip = await getClientIp();
        setUserIp(ip);

        // Load custom choices pool
        const customs = await loadCustomSelectionsByIp(ip);
        if (customs) {
          if (customs.customVibes?.length) {
            setVibesPool([...VIBE_OPTIONS, ...customs.customVibes]);
          }
          if (customs.customFoods?.length) {
            setFoodsPool([...FOOD_OPTIONS, ...customs.customFoods]);
          }
          if (customs.customTimes?.length) {
            setTimesPool([...TIME_PRESETS, ...customs.customTimes]);
          }
          if (customs.customLocations?.length) {
            setLocationsPool(customs.customLocations);
          }
        }

        // Load existing date proposal state
        const savedProposal = await loadProposalByIp(ip);
        if (savedProposal) {
          setPlannerState(savedProposal);
          if (savedProposal.agreed && savedProposal.vibe !== '' && savedProposal.date !== '') {
            setStep('ticket');
          } else if (savedProposal.agreed) {
            setStep('vibe');
          }
        } else {
          // Sync existing local state back to Firebase if it was already selected
          const savedLocal = localStorage.getItem('date_proposal_state');
          if (savedLocal) {
            try {
              const parsed = JSON.parse(savedLocal) as DatePlannerState;
              if (parsed.agreed) {
                await saveProposalByIp(ip, parsed);
                if (parsed.vibe !== '' && parsed.date !== '') {
                  setStep('ticket');
                } else {
                  setStep('vibe');
                }
              }
            } catch (e) {}
          }
        }
      } catch (err) {
        console.warn("Could not load from Firebase synchronizer on mount", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchCloudData();
  }, []);

  // Save changes locally & sync securely with Firebase Cloud based on client IP
  const updatePlannerState = (updates: Partial<DatePlannerState>) => {
    setPlannerState((prev) => {
      const newState = { ...prev, ...updates };
      localStorage.setItem('date_proposal_state', JSON.stringify(newState));

      // Attempt background cloud save
      if (userIp) {
        saveProposalByIp(userIp, newState).catch((err) => {
          console.warn("Failed background auto-sync with Firestore", err);
        });
      }
      return newState;
    });
  };

  const handleYesChoice = () => {
    updatePlannerState({ agreed: true });
    setStep('celebrate');
  };

  const handleReset = async () => {
    setPlannerState(INITIAL_PLANNER_STATE);
    localStorage.removeItem('date_proposal_state');
    if (userIp) {
      await saveProposalByIp(userIp, INITIAL_PLANNER_STATE).catch(() => {});
    }
    setStep('ask');
  };

  // Callback to add user customized vibes
  const handleAddCustomVibe = async (newVibe: ChoiceOption) => {
    const updated = [...vibesPool, newVibe];
    setVibesPool(updated);
    const addedCustom = updated.filter(v => v.id.startsWith('custom_vibe_'));
    await saveCustomSelectionsByIp(userIp, {
      customVibes: addedCustom,
      customFoods: foodsPool.filter(f => f.id.startsWith('custom_food_')),
      customTimes: timesPool.filter(t => t.value.startsWith('custom_time_')),
      customLocations: locationsPool,
    }).catch(err => console.error("Cloud custom vibe error", err));
  };

  // Callback to add user customized foods
  const handleAddCustomFood = async (newFood: ChoiceOption) => {
    const updated = [...foodsPool, newFood];
    setFoodsPool(updated);
    const addedCustom = updated.filter(f => f.id.startsWith('custom_food_'));
    await saveCustomSelectionsByIp(userIp, {
      customVibes: vibesPool.filter(v => v.id.startsWith('custom_vibe_')),
      customFoods: addedCustom,
      customTimes: timesPool.filter(t => t.value.startsWith('custom_time_')),
      customLocations: locationsPool,
    }).catch(err => console.error("Cloud custom food error", err));
  };

  // Callback to add user customized timeslot
  const handleAddCustomTime = async (newTime: { value: string; label: string; emoji: string }) => {
    const updated = [...timesPool, newTime];
    setTimesPool(updated);
    const addedCustom = updated.filter(t => t.value.startsWith('custom_time_'));
    await saveCustomSelectionsByIp(userIp, {
      customVibes: vibesPool.filter(v => v.id.startsWith('custom_vibe_')),
      customFoods: foodsPool.filter(f => f.id.startsWith('custom_food_')),
      customTimes: addedCustom,
      customLocations: locationsPool,
    }).catch(err => console.error("Cloud custom time error", err));
  };

  // Callback to add user customized location chip
  const handleAddCustomLocation = async (newLocation: string) => {
    const updated = [...locationsPool, newLocation];
    setLocationsPool(updated);
    await saveCustomSelectionsByIp(userIp, {
      customVibes: vibesPool.filter(v => v.id.startsWith('custom_vibe_')),
      customFoods: foodsPool.filter(f => f.id.startsWith('custom_food_')),
      customTimes: timesPool.filter(t => t.value.startsWith('custom_time_')),
      customLocations: updated,
    }).catch(err => console.error("Cloud custom location error", err));
  };

  // Progress percentage solver
  const getProgressPercentage = () => {
    switch (step) {
      case 'ask': return 0;
      case 'celebrate': return 15;
      case 'vibe': return 40;
      case 'food': return 70;
      case 'datetime': return 90;
      case 'ticket': return 100;
      default: return 0;
    }
  };

  // Loading skeleton state
  if (isLoading) {
    return (
      <div className="relative min-h-screen w-full bg-vibrant-gradient flex flex-col items-center justify-center p-6 font-sans text-center">
        <FloatingHearts />
        <div className="w-full max-w-md bg-white border-[8px] border-[#FFEDF1] rounded-[40px] p-8 shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#FFF5F7] animate-bounce flex items-center justify-center mb-4 border border-[#FFD1DC]">
            <Heart className="w-8 h-8 text-[#FF69B4] fill-[#FFD1DC]" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-stone-800 animate-pulse">
            Connecting cloud map... 💘
          </h3>
          <p className="text-stone-400 text-xs mt-2 max-w-xs leading-relaxed">
            Synchronizing custom options pools, database saves, and proposal secure keys matching your IP...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-vibrant-gradient flex flex-col items-center justify-between py-6 px-4 overflow-x-hidden font-sans select-none">
      
      {/* Decorative Interactive Falling Sparkles & Hearts */}
      <FloatingHearts />

      {/* Header Brand */}
      <header className="z-10 w-full max-w-xl flex items-center justify-between pb-4 border-b border-pink-200/40">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => step !== 'ticket' && handleReset()}>
          <div className="w-9 h-9 rounded-full bg-white border border-pink-100 flex items-center justify-center shadow-xs">
            <Heart className="w-5 h-5 text-[#FF69B4] fill-[#FFD1DC] animate-pulse" />
          </div>
          <span className="font-display font-extrabold text-lg bg-linear-to-r from-[#FF69B4] to-[#FF1493] bg-clip-text text-transparent">
            Date Proposal
          </span>
        </div>
        <div className="text-[10px] font-semibold text-[#FF1493] bg-[#FFF5F7] border border-[#FFD1DC]/80 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-2xs">
          <Wifi className="w-3 h-3 text-[#FF69B4]" />
          <span className="uppercase tracking-wider">Cloud Connected: {userIp.slice(0, 15)}</span>
        </div>
      </header>

      {/* MAIN CAROUSEL FRAME */}
      <main className="z-10 w-full flex-1 flex items-center justify-center py-8">
        <div className="relative w-full max-w-2xl">
          
          {/* Subtle top progress track bar (not visible on start steps) */}
          {step !== 'ask' && step !== 'celebrate' && step !== 'ticket' && (
            <div className="w-full max-w-xl mx-auto mb-6 px-4">
              <div className="flex justify-between items-center text-[10px] font-bold text-[#FF69B4] uppercase tracking-widest mb-1.5">
                <span>Customize Date Design</span>
                <span>{getProgressPercentage()}% Ready</span>
              </div>
              <div className="h-1.5 w-full bg-pink-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${getProgressPercentage()}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="h-full bg-linear-to-r from-[#FF69B4] to-[#FF1493] rounded-full"
                />
              </div>
            </div>
          )}

          {/* Core Applet Content Box with slide-fade transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full bg-white border-[8px] border-[#FFEDF1] rounded-[36px] sm:rounded-[40px] vibrant-card-shadow p-6 sm:p-10"
            >
              {step === 'ask' && (
                <ProposalAsk onYes={handleYesChoice} />
              )}

              {step === 'celebrate' && (
                <YesCelebration onNext={() => setStep('vibe')} />
              )}

              {step === 'vibe' && (
                <VibeSelection
                  selectedVibe={plannerState.vibe}
                  vibesPool={vibesPool}
                  onAddCustomVibe={handleAddCustomVibe}
                  onSelect={(vibeId) => updatePlannerState({ vibe: vibeId })}
                  onNext={() => setStep('food')}
                  onBack={() => setStep('ask')}
                />
              )}

              {step === 'food' && (
                <FoodSelection
                  selectedFoods={plannerState.foods}
                  foodsPool={foodsPool}
                  onAddCustomFood={handleAddCustomFood}
                  onToggle={(foodId) => {
                    const isSelected = plannerState.foods.includes(foodId);
                    const newFoods = isSelected
                      ? plannerState.foods.filter((f) => f !== foodId)
                      : [...plannerState.foods, foodId];
                    updatePlannerState({ foods: newFoods });
                  }}
                  onNext={() => setStep('datetime')}
                  onBack={() => setStep('vibe')}
                />
              )}

              {step === 'datetime' && (
                <DateTimeSelection
                  selectedDateVal={plannerState.date}
                  selectedTimeSlotVal={plannerState.timeSlot}
                  customLocationVal={plannerState.customLocation}
                  specialRequestsVal={plannerState.specialRequests}
                  timesPool={timesPool}
                  locationsPool={locationsPool}
                  onAddCustomTime={handleAddCustomTime}
                  onAddCustomLocation={handleAddCustomLocation}
                  onStateUpdate={(updates) => updatePlannerState(updates)}
                  onNext={() => setStep('ticket')}
                  onBack={() => setStep('food')}
                />
              )}

              {step === 'ticket' && (
                <DateTicket
                  state={plannerState}
                  vibesPool={vibesPool}
                  foodsPool={foodsPool}
                  onReset={handleReset}
                />
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </main>

      {/* Small Cute Footer */}
      <footer className="z-10 w-full text-center py-2 text-[10px] font-semibold text-rose-400 tracking-wider">
        <span>MADE WITH PURE LOVE & BOUNCING HEARTS © 2026</span>
      </footer>
    </div>
  );
}
