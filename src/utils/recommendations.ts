import { Emotion, Need, Behavior, Skill, Habit } from '../types';
import type { EmotionData } from '../data/emotionsGrid';

/**
 * Get suggested needs based on selected emotions (legacy format).
 * Returns union of needs linked to selected emotions, ranked by frequency of links.
 */
export function getSuggestedNeeds(
  selectedEmotionIds: string[],
  emotions: Emotion[],
  allNeeds: Need[]
): Need[] {
  // Count how many times each need is linked across selected emotions
  const needFrequency: Record<string, number> = {};

  for (const emotionId of selectedEmotionIds) {
    const emotion = emotions.find((e) => e.id === emotionId);
    if (emotion) {
      for (const needId of emotion.linkedNeedIds) {
        needFrequency[needId] = (needFrequency[needId] || 0) + 1;
      }
    }
  }

  // Get unique need IDs and sort by frequency (descending), then by ID for stable tie-break
  const sortedNeedIds = Object.keys(needFrequency).sort((a, b) => {
    const freqDiff = needFrequency[b] - needFrequency[a];
    if (freqDiff !== 0) return freqDiff;
    return a.localeCompare(b); // Stable tie-break
  });

  // Map to Need objects
  return sortedNeedIds
    .map((id) => allNeeds.find((n) => n.id === id))
    .filter((n): n is Need => n !== undefined);
}

/**
 * Get suggested needs based on selected emotions (new EmotionData format).
 * Returns union of needs linked to selected emotions, ranked by frequency of links.
 */
export function getSuggestedNeedsFromEmotionData(
  selectedEmotions: EmotionData[],
  allNeeds: Need[]
): Need[] {
  // Count how many times each need is linked across selected emotions
  const needFrequency: Record<string, number> = {};

  for (const emotion of selectedEmotions) {
    for (const needId of emotion.linkedNeedIds) {
      needFrequency[needId] = (needFrequency[needId] || 0) + 1;
    }
  }

  // Get unique need IDs and sort by frequency (descending), then by ID for stable tie-break
  const sortedNeedIds = Object.keys(needFrequency).sort((a, b) => {
    const freqDiff = needFrequency[b] - needFrequency[a];
    if (freqDiff !== 0) return freqDiff;
    return a.localeCompare(b); // Stable tie-break
  });

  // Map to Need objects
  return sortedNeedIds
    .map((id) => allNeeds.find((n) => n.id === id))
    .filter((n): n is Need => n !== undefined);
}

/**
 * Get behaviors that match any of the selected needs.
 * Separates into short-term relief and long-term supportive behaviors.
 */
export function getBehaviorsForNeeds(
  selectedNeedIds: string[],
  allBehaviors: Behavior[]
): { shortTerm: Behavior[]; longTerm: Behavior[] } {
  const matchingBehaviors = allBehaviors.filter((behavior) =>
    behavior.needIds.some((needId) => selectedNeedIds.includes(needId))
  );

  // Sort by number of matching needs (descending), then by ID for stable tie-break
  const sortByRelevance = (a: Behavior, b: Behavior) => {
    const aMatches = a.needIds.filter((id) => selectedNeedIds.includes(id)).length;
    const bMatches = b.needIds.filter((id) => selectedNeedIds.includes(id)).length;
    const matchDiff = bMatches - aMatches;
    if (matchDiff !== 0) return matchDiff;
    return a.id.localeCompare(b.id); // Stable tie-break
  };

  return {
    shortTerm: matchingBehaviors.filter((b) => b.type === 'shortTerm').sort(sortByRelevance),
    longTerm: matchingBehaviors.filter((b) => b.type === 'longTerm').sort(sortByRelevance),
  };
}

/**
 * Get the best matching skill for the selected needs and chosen behavior.
 * Ranks by highest overlap with selected needs, with stable tie-break.
 */
export function getSuggestedSkill(
  selectedNeedIds: string[],
  chosenBehaviorId: string | null,
  allSkills: Skill[],
  allBehaviors: Behavior[]
): Skill | null {
  if (selectedNeedIds.length === 0) return null;

  // Get needs from the chosen behavior if available
  const chosenBehavior = allBehaviors.find((b) => b.id === chosenBehaviorId);
  const behaviorNeedIds = chosenBehavior?.needIds || [];

  // Combine selected needs with behavior needs for better matching
  const allRelevantNeedIds = [...new Set([...selectedNeedIds, ...behaviorNeedIds])];

  // Score each skill by overlap with relevant needs
  const scoredSkills = allSkills.map((skill) => ({
    skill,
    score: skill.needIds.filter((id) => allRelevantNeedIds.includes(id)).length,
  }));

  // Sort by score (descending), then by ID for stable tie-break
  scoredSkills.sort((a, b) => {
    const scoreDiff = b.score - a.score;
    if (scoreDiff !== 0) return scoreDiff;
    return a.skill.id.localeCompare(b.skill.id);
  });

  // Return the top skill if it has any overlap
  const top = scoredSkills[0];
  return top && top.score > 0 ? top.skill : null;
}

/**
 * Get the best matching habit for the selected needs and chosen behavior.
 * Ranks by highest overlap with selected needs, with stable tie-break.
 */
export function getSuggestedHabit(
  selectedNeedIds: string[],
  chosenBehaviorId: string | null,
  allHabits: Habit[],
  allBehaviors: Behavior[]
): Habit | null {
  if (selectedNeedIds.length === 0) return null;

  // Get needs from the chosen behavior if available
  const chosenBehavior = allBehaviors.find((b) => b.id === chosenBehaviorId);
  const behaviorNeedIds = chosenBehavior?.needIds || [];

  // Combine selected needs with behavior needs for better matching
  const allRelevantNeedIds = [...new Set([...selectedNeedIds, ...behaviorNeedIds])];

  // Score each habit by overlap with relevant needs
  const scoredHabits = allHabits.map((habit) => ({
    habit,
    score: habit.needIds.filter((id) => allRelevantNeedIds.includes(id)).length,
  }));

  // Sort by score (descending), then by ID for stable tie-break
  scoredHabits.sort((a, b) => {
    const scoreDiff = b.score - a.score;
    if (scoreDiff !== 0) return scoreDiff;
    return a.habit.id.localeCompare(b.habit.id);
  });

  // Return the top habit if it has any overlap
  const top = scoredHabits[0];
  return top && top.score > 0 ? top.habit : null;
}

/**
 * Generate a unique session ID
 */
export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
