import { z } from 'zod';

// Color zones for emotions
export type ColorZone = 'red' | 'blue' | 'yellow' | 'green';

// Emotion type
export interface Emotion {
  id: string;
  label: string;
  colorZone: ColorZone;
  description?: string;
  linkedNeedIds: string[];
}

// Need type
export interface Need {
  id: string;
  label: string;
  description?: string;
  category?: string;
  tags?: string[];
}

// Behavior type (replaces Strategy)
export interface Behavior {
  id: string;
  label: string;
  type: 'shortTerm' | 'longTerm';
  description?: string;
  needIds: string[];
  commonContexts?: string[];
}

// Skill type
export interface Skill {
  id: string;
  label: string;
  description: string;
  needIds: string[];
  tags?: string[];
  durationMinutes?: number;
}

// Habit type
export interface Habit {
  id: string;
  label: string;
  description: string;
  needIds: string[];
  tags?: string[];
  frequency?: string;
}

// Session log type
export interface SessionLog {
  id: string;
  timestamp: string;
  selectedEmotionIds: string[];
  selectedNeedIds: string[];
  chosenBehaviorId: string;
  suggestedSkillId: string;
  suggestedHabitId: string;
  reflection?: string;
}

// Current flow state
export interface FlowState {
  selectedEmotionIds: string[];
  selectedNeedIds: string[];
  suggestedNeedIds: string[];
  shortTermBehaviors: Behavior[];
  longTermBehaviors: Behavior[];
  chosenBehaviorId: string | null;
  suggestedSkillId: string | null;
  suggestedHabitId: string | null;
}

// Zod schemas for validation
export const EmotionSchema = z.object({
  id: z.string(),
  label: z.string(),
  colorZone: z.enum(['red', 'blue', 'yellow', 'green']),
  description: z.string().optional(),
  linkedNeedIds: z.array(z.string()),
});

export const NeedSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const BehaviorSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(['shortTerm', 'longTerm']),
  description: z.string().optional(),
  needIds: z.array(z.string()),
  commonContexts: z.array(z.string()).optional(),
});

export const SkillSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string(),
  needIds: z.array(z.string()),
  tags: z.array(z.string()).optional(),
  durationMinutes: z.number().optional(),
});

export const HabitSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string(),
  needIds: z.array(z.string()),
  tags: z.array(z.string()).optional(),
  frequency: z.string().optional(),
});

export const SessionLogSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  selectedEmotionIds: z.array(z.string()),
  selectedNeedIds: z.array(z.string()),
  chosenBehaviorId: z.string(),
  suggestedSkillId: z.string(),
  suggestedHabitId: z.string(),
  reflection: z.string().optional(),
});

// Array schemas for parsing JSON files
export const EmotionsArraySchema = z.array(EmotionSchema);
export const NeedsArraySchema = z.array(NeedSchema);
export const BehaviorsArraySchema = z.array(BehaviorSchema);
export const SkillsArraySchema = z.array(SkillSchema);
export const HabitsArraySchema = z.array(HabitSchema);
export const SessionLogsArraySchema = z.array(SessionLogSchema);

