import {
  getSuggestedNeeds,
  getBehaviorsForNeeds,
  getSuggestedSkill,
  getSuggestedHabit,
} from '../src/utils/recommendations';
import type { Emotion, Need, Behavior, Skill, Habit } from '../src/types';

// Test data
const mockEmotions: Emotion[] = [
  {
    id: 'anxious',
    label: 'Anxious',
    colorZone: 'red',
    linkedNeedIds: ['safety', 'certainty', 'support'],
  },
  {
    id: 'sad',
    label: 'Sad',
    colorZone: 'blue',
    linkedNeedIds: ['connection', 'support', 'understanding'],
  },
  {
    id: 'calm',
    label: 'Calm',
    colorZone: 'green',
    linkedNeedIds: ['peace', 'safety', 'rest'],
  },
];

const mockNeeds: Need[] = [
  { id: 'safety', label: 'Safety' },
  { id: 'certainty', label: 'Certainty' },
  { id: 'support', label: 'Support' },
  { id: 'connection', label: 'Connection' },
  { id: 'understanding', label: 'Understanding' },
  { id: 'peace', label: 'Peace' },
  { id: 'rest', label: 'Rest' },
];

const mockBehaviors: Behavior[] = [
  {
    id: 'avoid',
    label: 'Avoiding',
    type: 'shortTerm',
    needIds: ['safety', 'certainty'],
  },
  {
    id: 'grounding',
    label: 'Grounding',
    type: 'longTerm',
    needIds: ['safety', 'certainty', 'rest'],
  },
  {
    id: 'reach-out',
    label: 'Reaching out',
    type: 'longTerm',
    needIds: ['connection', 'support'],
  },
];

const mockSkills: Skill[] = [
  {
    id: 'box-breathing',
    label: 'Box Breathing',
    description: 'Breathing exercise',
    needIds: ['safety', 'rest'],
  },
  {
    id: 'name-emotion',
    label: 'Name the Emotion',
    description: 'Naming exercise',
    needIds: ['understanding', 'connection'],
  },
];

const mockHabits: Habit[] = [
  {
    id: 'morning-intention',
    label: 'Morning Intention',
    description: 'Set daily intention',
    needIds: ['certainty', 'rest'],
  },
  {
    id: 'connection-reach-out',
    label: 'Connection Reach-Out',
    description: 'Weekly connection',
    needIds: ['connection', 'support'],
  },
];

describe('getSuggestedNeeds', () => {
  it('returns needs linked to selected emotions, ranked by frequency', () => {
    const result = getSuggestedNeeds(['anxious', 'sad'], mockEmotions, mockNeeds);
    const resultIds = result.map((n) => n.id);

    // 'support' appears in both emotions (frequency 2)
    expect(resultIds[0]).toBe('support');
    // Other needs should follow with frequency 1, sorted alphabetically for tie-break
    expect(resultIds).toContain('safety');
    expect(resultIds).toContain('certainty');
    expect(resultIds).toContain('connection');
    expect(resultIds).toContain('understanding');
  });

  it('returns empty array when no emotions selected', () => {
    const result = getSuggestedNeeds([], mockEmotions, mockNeeds);
    expect(result).toEqual([]);
  });

  it('handles single emotion selection', () => {
    const result = getSuggestedNeeds(['calm'], mockEmotions, mockNeeds);
    const resultIds = result.map((n) => n.id);

    expect(resultIds).toContain('peace');
    expect(resultIds).toContain('safety');
    expect(resultIds).toContain('rest');
    expect(resultIds.length).toBe(3);
  });
});

describe('getBehaviorsForNeeds', () => {
  it('separates behaviors into shortTerm and longTerm', () => {
    const result = getBehaviorsForNeeds(['safety', 'certainty'], mockBehaviors);

    expect(result.shortTerm.map((b) => b.id)).toContain('avoid');
    expect(result.longTerm.map((b) => b.id)).toContain('grounding');
  });

  it('returns empty arrays when no matching needs', () => {
    const result = getBehaviorsForNeeds(['nonexistent'], mockBehaviors);

    expect(result.shortTerm).toEqual([]);
    expect(result.longTerm).toEqual([]);
  });

  it('ranks behaviors by number of matching needs', () => {
    const result = getBehaviorsForNeeds(['safety', 'certainty', 'rest'], mockBehaviors);

    // 'grounding' matches all 3 needs, 'avoid' matches 2
    expect(result.longTerm[0].id).toBe('grounding');
    expect(result.shortTerm[0].id).toBe('avoid');
  });
});

describe('getSuggestedSkill', () => {
  it('returns skill with highest overlap with selected needs', () => {
    const result = getSuggestedSkill(['safety', 'rest'], null, mockSkills, mockBehaviors);

    expect(result?.id).toBe('box-breathing');
  });

  it('returns null when no matching skills', () => {
    const result = getSuggestedSkill(['nonexistent'], null, mockSkills, mockBehaviors);

    expect(result).toBeNull();
  });

  it('returns null when no needs selected', () => {
    const result = getSuggestedSkill([], null, mockSkills, mockBehaviors);

    expect(result).toBeNull();
  });

  it('considers chosen behavior needs in scoring', () => {
    // When we choose 'reach-out' behavior which has connection/support needs
    const result = getSuggestedSkill(['understanding'], 'reach-out', mockSkills, mockBehaviors);

    // 'name-emotion' should score higher because it matches understanding AND connection
    expect(result?.id).toBe('name-emotion');
  });
});

describe('getSuggestedHabit', () => {
  it('returns habit with highest overlap with selected needs', () => {
    const result = getSuggestedHabit(['connection', 'support'], null, mockHabits, mockBehaviors);

    expect(result?.id).toBe('connection-reach-out');
  });

  it('returns null when no matching habits', () => {
    const result = getSuggestedHabit(['nonexistent'], null, mockHabits, mockBehaviors);

    expect(result).toBeNull();
  });

  it('uses stable tie-break for consistent results', () => {
    // Both habits have similar overlap potential
    const result1 = getSuggestedHabit(['certainty'], null, mockHabits, mockBehaviors);
    const result2 = getSuggestedHabit(['certainty'], null, mockHabits, mockBehaviors);

    // Results should be consistent across calls
    expect(result1?.id).toBe(result2?.id);
  });
});

