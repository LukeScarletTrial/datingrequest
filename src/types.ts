/**
 * Date Proposal Applet - Types
 */

export type DateStep = 'ask' | 'celebrate' | 'vibe' | 'food' | 'datetime' | 'ticket';

export interface DatePlannerState {
  agreed: boolean;
  vibe: string;
  activities: string[];
  foods: string[];
  date: string;
  timeSlot: string;
  customLocation: string;
  specialRequests: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  emoji: string;
  description?: string;
  color: string;
}
