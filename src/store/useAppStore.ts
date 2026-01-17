import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Need,
  Behavior,
  Skill,
  Habit,
  SessionLog,
  FlowState,
  SessionLogSchema,
  SessionLogsArraySchema,
} from '../types';
import {
  getBehaviorsForNeeds,
  getSuggestedSkill,
  getSuggestedHabit,
  generateSessionId,
} from '../utils/recommendations';

// Import data
import needsData from '../data/needs.json';
import behaviorsData from '../data/behaviors.json';
import skillsData from '../data/skills.json';
import habitsData from '../data/habits.json';

const HISTORY_STORAGE_KEY = '@needs_navigator_history';

interface AppState {
  // Static data
  needs: Need[];
  behaviors: Behavior[];
  skills: Skill[];
  habits: Habit[];

  // Current flow state
  flow: FlowState;

  // History
  history: SessionLog[];
  isHistoryLoaded: boolean;

  // Actions
  setSelectedEmotions: (emotionIds: string[]) => void;
  setSelectedNeeds: (needIds: string[]) => void;
  setChosenBehavior: (behaviorId: string) => void;
  computeSuggestions: () => void;
  saveSession: (reflection?: string) => Promise<void>;
  loadHistory: () => Promise<void>;
  resetFlow: () => void;
  getSessionById: (id: string) => SessionLog | undefined;
}

const initialFlowState: FlowState = {
  selectedEmotionIds: [],
  selectedNeedIds: [],
  suggestedNeedIds: [],
  shortTermBehaviors: [],
  longTermBehaviors: [],
  chosenBehaviorId: null,
  suggestedSkillId: null,
  suggestedHabitId: null,
};

export const useAppStore = create<AppState>((set, get) => ({
  // Initialize with imported data
  needs: needsData as Need[],
  behaviors: behaviorsData as Behavior[],
  skills: skillsData as Skill[],
  habits: habitsData as Habit[],

  flow: { ...initialFlowState },
  history: [],
  isHistoryLoaded: false,

  setSelectedEmotions: (emotionIds: string[]) => {
    // Store emotion IDs (labels) - needs screen will compute suggestions via emotionNeedMap
    set((state) => ({
      flow: {
        ...state.flow,
        selectedEmotionIds: emotionIds,
        // Note: suggestedNeedIds is computed by needs screen using emotionNeedMap.ts
        // Reset downstream selections when emotions change
        selectedNeedIds: [],
        shortTermBehaviors: [],
        longTermBehaviors: [],
        chosenBehaviorId: null,
        suggestedSkillId: null,
        suggestedHabitId: null,
      },
    }));
  },

  setSelectedNeeds: (needIds: string[]) => {
    const { behaviors } = get();

    // Compute behaviors for selected needs
    const { shortTerm, longTerm } = getBehaviorsForNeeds(needIds, behaviors);

    set((state) => ({
      flow: {
        ...state.flow,
        selectedNeedIds: needIds,
        shortTermBehaviors: shortTerm,
        longTermBehaviors: longTerm,
        // Reset downstream selections when needs change
        chosenBehaviorId: null,
        suggestedSkillId: null,
        suggestedHabitId: null,
      },
    }));
  },

  setChosenBehavior: (behaviorId: string) => {
    set((state) => ({
      flow: {
        ...state.flow,
        chosenBehaviorId: behaviorId,
      },
    }));
    // Compute skill and habit suggestions
    get().computeSuggestions();
  },

  computeSuggestions: () => {
    const { flow, skills, habits, behaviors } = get();
    const { selectedNeedIds, chosenBehaviorId } = flow;

    const suggestedSkill = getSuggestedSkill(selectedNeedIds, chosenBehaviorId, skills, behaviors);
    const suggestedHabit = getSuggestedHabit(selectedNeedIds, chosenBehaviorId, habits, behaviors);

    set((state) => ({
      flow: {
        ...state.flow,
        suggestedSkillId: suggestedSkill?.id || null,
        suggestedHabitId: suggestedHabit?.id || null,
      },
    }));
  },

  saveSession: async (reflection?: string) => {
    const { flow, history } = get();
    const { selectedEmotionIds, selectedNeedIds, chosenBehaviorId, suggestedSkillId, suggestedHabitId } = flow;

    if (!chosenBehaviorId || !suggestedSkillId || !suggestedHabitId) {
      throw new Error('Cannot save session: missing required selections');
    }

    const newSession: SessionLog = {
      id: generateSessionId(),
      timestamp: new Date().toISOString(),
      selectedEmotionIds,
      selectedNeedIds,
      chosenBehaviorId,
      suggestedSkillId,
      suggestedHabitId,
      reflection,
    };

    // Validate with Zod
    SessionLogSchema.parse(newSession);

    const updatedHistory = [newSession, ...history];

    // Persist to AsyncStorage
    try {
      await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Failed to save session to storage:', error);
      throw error;
    }

    set({ history: updatedHistory });
  },

  loadHistory: async () => {
    try {
      const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Validate with Zod
        const validated = SessionLogsArraySchema.parse(parsed);
        set({ history: validated, isHistoryLoaded: true });
      } else {
        set({ isHistoryLoaded: true });
      }
    } catch (error) {
      console.error('Failed to load history from storage:', error);
      set({ isHistoryLoaded: true });
    }
  },

  resetFlow: () => {
    set({ flow: { ...initialFlowState } });
  },

  getSessionById: (id: string) => {
    return get().history.find((session) => session.id === id);
  },

}));
