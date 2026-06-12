import { ChoiceOption } from './types';

export const VIBE_OPTIONS: ChoiceOption[] = [
  {
    id: 'cafe',
    label: 'Cozy Café Chat',
    emoji: '☕',
    description: 'Fresh coffee, sweet pastries, and talking for hours.',
    color: 'from-amber-100 to-amber-200 text-amber-900 border-amber-300'
  },
  {
    id: 'picnic',
    label: 'Sunset Picnic',
    emoji: '🧺',
    description: 'Gazing at clouds with a blanket and yummy finger foods.',
    color: 'from-emerald-100 to-emerald-200 text-emerald-900 border-emerald-300'
  },
  {
    id: 'arcade',
    label: 'Arcade & Games',
    emoji: '👾',
    description: 'Competitive Mario Kart, skeeball, and winning plushies.',
    color: 'from-cyan-100 to-cyan-200 text-cyan-900 border-cyan-300'
  },
  {
    id: 'dinner',
    label: 'Romantic Dinner',
    emoji: '🍷',
    description: 'Dressing up, soft lighting, and standard delicious foods.',
    color: 'from-rose-100 to-rose-200 text-rose-900 border-rose-300'
  },
  {
    id: 'stargazing',
    label: 'Cozy Stargazing',
    emoji: '✨',
    description: 'Tucked under thick blankets counting shooting stars.',
    color: 'from-indigo-100 to-indigo-200 text-indigo-900 border-indigo-300'
  },
  {
    id: 'movie',
    label: 'Movie Marathon',
    emoji: '🍿',
    description: 'Holding hands in the dark eating giant boxes of popcorn.',
    color: 'from-violet-100 to-violet-200 text-violet-900 border-violet-300'
  }
];

export const FOOD_OPTIONS: ChoiceOption[] = [
  {
    id: 'sushi',
    label: 'Sushi Rolls',
    emoji: '🍣',
    color: 'from-red-50 to-orange-100 text-orange-950 border-orange-200'
  },
  {
    id: 'pizza',
    label: 'Cheesy Pizza',
    emoji: '🍕',
    color: 'from-yellow-50 to-amber-100 text-amber-950 border-amber-200'
  },
  {
    id: 'sushi_ramen',
    label: 'Warm Ramen',
    emoji: '🍜',
    color: 'from-orange-50 to-red-100 text-red-950 border-red-200'
  },
  {
    id: 'icecream',
    label: 'Ice Cream & Waffles',
    emoji: '🍦',
    color: 'from-pink-50 to-rose-100 text-rose-950 border-rose-200'
  },
  {
    id: 'boba',
    label: 'Boba & Donuts',
    emoji: '🧋',
    color: 'from-amber-50 to-amber-100 text-stone-900 border-amber-200'
  },
  {
    id: 'tacos',
    label: 'Crunchy Tacos',
    emoji: '🌮',
    color: 'from-lime-50 to-emerald-100 text-emerald-950 border-emerald-200'
  },
  {
    id: 'fancy',
    label: 'Steak & Salad',
    emoji: '🥩',
    color: 'from-rose-50 to-red-100 text-red-950 border-red-200'
  },
  {
    id: 'surprise',
    label: 'Surprise Me!',
    emoji: '🎁',
    color: 'from-purple-50 to-indigo-100 text-indigo-950 border-indigo-200'
  }
];

export const DATE_PRESETS = [
  { value: 'this_friday', label: 'This Friday!', desc: 'End the week with a smile' },
  { value: 'this_saturday', label: 'This Saturday!', desc: 'The golden day for absolute fun' },
  { value: 'this_sunday', label: 'This Sunday!', desc: 'A cozy end-of-week adventure' },
  { value: 'next_weekend', label: 'Next Weekend!', desc: 'Something exciting to look forward to' },
  { value: 'custom', label: 'Pick custom date... 🗓️', desc: 'Choose a specific date that works' }
];

export const TIME_PRESETS = [
  { value: 'morning', label: 'Morning Breeze (10:00 AM)', emoji: '🌅' },
  { value: 'afternoon', label: 'Afternoon Spark (2:00 PM)', emoji: '☀️' },
  { value: 'sunset', label: 'Sunset Glow (6:30 PM)', emoji: '🌆' },
  { value: 'night', label: 'Starry Evening (8:30 PM)', emoji: '🌌' }
];

export const FUN_CUPID_QUOTES = [
  "You're making the absolute best choice of your week!",
  "A database somewhere just recorded a major spike in heartbeats. ❤️",
  "Warning: Extreme level of cute times ahead!",
  "100% match rate detected by space-time cupid division. 💫",
  "You belong with me, and we belong on a date!",
  "Your smile is my absolute favorite sight."
];
