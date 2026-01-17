// src/data/emotionNeedMap.ts

import type { EmotionItem } from "./emotions-and-definitions";
import type { NeedId } from "./needs";

export type NeedLink = {
  needId: NeedId;
  weight: number; // 0..1
};

export type EmotionNeedMapping = {
  emotionLabel: string;
  needState: "met" | "unmet"; // met for pleasant, unmet for unpleasant
  links: NeedLink[]; // 1–3, ordered strongest→weakest
};

export type NeedSuggestion = {
  needId: NeedId;
  score: number;
  reasons: string[];
};

/**
 * 1) Explicit mappings for your pasted emotion words.
 * 2) A robust fallback (by quadrant + keyword rules) so suggestions never go empty
 *    and you're protected if labels vary or you add new emotions later.
 *
 * IMPORTANT: Keep keys in Title Case exactly as labels appear in your EMOTIONS list.
 * Matching is normalized anyway, so minor casing differences are fine.
 */
const EXPLICIT: Record<string, EmotionNeedMapping> = {
  // -----------------------
  // High-Energy Positive
  // -----------------------
  "Pleased": { emotionLabel: "Pleased", needState: "met", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.82 }, { needId: "CLOSURE_RESOLUTION", weight: 0.72 }, { needId: "COMFORT_EASE", weight: 0.62 }] },
  "Glad": { emotionLabel: "Glad", needState: "met", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.76 }, { needId: "SUPPORT_HELP", weight: 0.64 }, { needId: "COMFORT_EASE", weight: 0.60 }] },
  "Happy": { emotionLabel: "Happy", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.76 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.68 }, { needId: "PURPOSE_MEANING", weight: 0.60 }] },
  "Joyful": { emotionLabel: "Joyful", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.82 }, { needId: "PURPOSE_MEANING", weight: 0.70 }, { needId: "LOVE_AFFECTION", weight: 0.62 }] },
  "Cheerful": { emotionLabel: "Cheerful", needState: "met", links: [{ needId: "FUN_PLAY", weight: 0.78 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.60 }] },
  "Upbeat": { emotionLabel: "Upbeat", needState: "met", links: [{ needId: "PURPOSE_MEANING", weight: 0.74 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.66 }, { needId: "SELF_WORTH", weight: 0.58 }] },
  "Perky": { emotionLabel: "Perky", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.72 }, { needId: "NOVELTY_STIMULATION", weight: 0.66 }, { needId: "FUN_PLAY", weight: 0.60 }] },
  "Amused": { emotionLabel: "Amused", needState: "met", links: [{ needId: "FUN_PLAY", weight: 0.86 }, { needId: "NOVELTY_STIMULATION", weight: 0.64 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.54 }] },
  "Playful": { emotionLabel: "Playful", needState: "met", links: [{ needId: "FUN_PLAY", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "FREEDOM_SPACE", weight: 0.54 }] },
  "Hopeful": { emotionLabel: "Hopeful", needState: "met", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.76 }, { needId: "PURPOSE_MEANING", weight: 0.70 }, { needId: "CONTROL_INFLUENCE", weight: 0.56 }] },
  "Fortunate": { emotionLabel: "Fortunate", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.74 }, { needId: "SUPPORT_HELP", weight: 0.62 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.56 }] },
  "Optimistic": { emotionLabel: "Optimistic", needState: "met", links: [{ needId: "PURPOSE_MEANING", weight: 0.72 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.62 }, { needId: "SELF_WORTH", weight: 0.56 }] },
  "Confident": { emotionLabel: "Confident", needState: "met", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.84 }, { needId: "SELF_WORTH", weight: 0.72 }, { needId: "AUTONOMY_CHOICE", weight: 0.56 }] },
  "Proud": { emotionLabel: "Proud", needState: "met", links: [{ needId: "RECOGNITION_VALUE", weight: 0.80 }, { needId: "COMPETENCE_MASTERY", weight: 0.72 }, { needId: "SELF_WORTH", weight: 0.62 }] },
  "Motivated": { emotionLabel: "Motivated", needState: "met", links: [{ needId: "PURPOSE_MEANING", weight: 0.78 }, { needId: "COMPETENCE_MASTERY", weight: 0.68 }, { needId: "AUTONOMY_CHOICE", weight: 0.56 }] },
  "Determined": { emotionLabel: "Determined", needState: "met", links: [{ needId: "AUTONOMY_CHOICE", weight: 0.74 }, { needId: "COMPETENCE_MASTERY", weight: 0.70 }, { needId: "CONTROL_INFLUENCE", weight: 0.58 }] },
  "Encouraged": { emotionLabel: "Encouraged", needState: "met", links: [{ needId: "SUPPORT_HELP", weight: 0.80 }, { needId: "SELF_WORTH", weight: 0.64 }, { needId: "COMPETENCE_MASTERY", weight: 0.58 }] },
  "Alive": { emotionLabel: "Alive", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.70 }, { needId: "PURPOSE_MEANING", weight: 0.66 }, { needId: "REST_RECOVERY", weight: 0.56 }] },
  "Inspired": { emotionLabel: "Inspired", needState: "met", links: [{ needId: "GROWTH_LEARNING", weight: 0.82 }, { needId: "PURPOSE_MEANING", weight: 0.74 }, { needId: "AUTONOMY_CHOICE", weight: 0.54 }] },
  "Energetic": { emotionLabel: "Energetic", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.74 }, { needId: "NOVELTY_STIMULATION", weight: 0.62 }, { needId: "PURPOSE_MEANING", weight: 0.52 }] },
  "Vibrant": { emotionLabel: "Vibrant", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.68 }, { needId: "NOVELTY_STIMULATION", weight: 0.62 }, { needId: "SELF_WORTH", weight: 0.54 }] },
  "Lively": { emotionLabel: "Lively", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.70 }, { needId: "FUN_PLAY", weight: 0.66 }, { needId: "NOVELTY_STIMULATION", weight: 0.56 }] },
  "Radiant": { emotionLabel: "Radiant", needState: "met", links: [{ needId: "SELF_WORTH", weight: 0.68 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.64 }, { needId: "RECOGNITION_VALUE", weight: 0.60 }] },
  "Enthusiastic": { emotionLabel: "Enthusiastic", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.78 }, { needId: "PURPOSE_MEANING", weight: 0.66 }, { needId: "GROWTH_LEARNING", weight: 0.56 }] },
  "Eager": { emotionLabel: "Eager", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.78 }, { needId: "PURPOSE_MEANING", weight: 0.64 }, { needId: "AUTONOMY_CHOICE", weight: 0.54 }] },
  "Excited": { emotionLabel: "Excited", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.82 }, { needId: "FUN_PLAY", weight: 0.64 }, { needId: "PURPOSE_MEANING", weight: 0.56 }] },
  "Thrilled": { emotionLabel: "Thrilled", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.76 }, { needId: "RECOGNITION_VALUE", weight: 0.64 }, { needId: "SELF_WORTH", weight: 0.58 }] },
  "Delighted": { emotionLabel: "Delighted", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.70 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.62 }, { needId: "FUN_PLAY", weight: 0.58 }] },
  "Fantastic": { emotionLabel: "Fantastic", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.66 }, { needId: "SELF_WORTH", weight: 0.60 }] },
  "Amazed": { emotionLabel: "Amazed", needState: "met", links: [{ needId: "GROWTH_LEARNING", weight: 0.74 }, { needId: "NOVELTY_STIMULATION", weight: 0.70 }, { needId: "PURPOSE_MEANING", weight: 0.54 }] },
  "Intrigued": { emotionLabel: "Intrigued", needState: "met", links: [{ needId: "GROWTH_LEARNING", weight: 0.80 }, { needId: "NOVELTY_STIMULATION", weight: 0.70 }, { needId: "AUTONOMY_CHOICE", weight: 0.50 }] },
  "Passionate": { emotionLabel: "Passionate", needState: "met", links: [{ needId: "PURPOSE_MEANING", weight: 0.82 }, { needId: "AUTONOMY_CHOICE", weight: 0.62 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.54 }] },
  "Empowered": { emotionLabel: "Empowered", needState: "met", links: [{ needId: "AUTONOMY_CHOICE", weight: 0.84 }, { needId: "CONTROL_INFLUENCE", weight: 0.72 }, { needId: "COMPETENCE_MASTERY", weight: 0.60 }] },
  "Fearless": { emotionLabel: "Fearless", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.66 }, { needId: "SELF_WORTH", weight: 0.64 }, { needId: "AUTONOMY_CHOICE", weight: 0.62 }] },
  "Free": { emotionLabel: "Free", needState: "met", links: [{ needId: "FREEDOM_SPACE", weight: 0.86 }, { needId: "AUTONOMY_CHOICE", weight: 0.66 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Carefree": { emotionLabel: "Carefree", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.74 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.56 }] },
  "Rejuvenated": { emotionLabel: "Rejuvenated", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.88 }, { needId: "COMFORT_EASE", weight: 0.62 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Energized": { emotionLabel: "Energized", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.80 }, { needId: "NOVELTY_STIMULATION", weight: 0.60 }, { needId: "PURPOSE_MEANING", weight: 0.52 }] },
  "Invigorated": { emotionLabel: "Invigorated", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.76 }, { needId: "NOVELTY_STIMULATION", weight: 0.62 }, { needId: "GROWTH_LEARNING", weight: 0.52 }] },
  "Giddy": { emotionLabel: "Giddy", needState: "met", links: [{ needId: "FUN_PLAY", weight: 0.86 }, { needId: "NOVELTY_STIMULATION", weight: 0.66 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.50 }] },
  "Bubbly": { emotionLabel: "Bubbly", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.74 }, { needId: "FUN_PLAY", weight: 0.70 }, { needId: "SELF_WORTH", weight: 0.50 }] },
  "Exuberant": { emotionLabel: "Exuberant", needState: "met", links: [{ needId: "FUN_PLAY", weight: 0.80 }, { needId: "NOVELTY_STIMULATION", weight: 0.66 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.56 }] },
  "Jubilant": { emotionLabel: "Jubilant", needState: "met", links: [{ needId: "RECOGNITION_VALUE", weight: 0.78 }, { needId: "COMPETENCE_MASTERY", weight: 0.66 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.54 }] },
  "Elated": { emotionLabel: "Elated", needState: "met", links: [{ needId: "SELF_WORTH", weight: 0.72 }, { needId: "NOVELTY_STIMULATION", weight: 0.62 }, { needId: "PURPOSE_MEANING", weight: 0.58 }] },
  "Overjoyed": { emotionLabel: "Overjoyed", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.74 }, { needId: "LOVE_AFFECTION", weight: 0.64 }, { needId: "PURPOSE_MEANING", weight: 0.56 }] },
  "Ecstatic": { emotionLabel: "Ecstatic", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.72 }, { needId: "SELF_WORTH", weight: 0.62 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.58 }] },
  "Euphoric": { emotionLabel: "Euphoric", needState: "met", links: [{ needId: "SELF_WORTH", weight: 0.72 }, { needId: "NOVELTY_STIMULATION", weight: 0.66 }, { needId: "FREEDOM_SPACE", weight: 0.52 }] },
  "Exhilarated": { emotionLabel: "Exhilarated", needState: "met", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.78 }, { needId: "REST_RECOVERY", weight: 0.56 }, { needId: "COMPETENCE_MASTERY", weight: 0.54 }] },
  "Triumphant": { emotionLabel: "Triumphant", needState: "met", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.82 }, { needId: "RECOGNITION_VALUE", weight: 0.72 }, { needId: "PURPOSE_MEANING", weight: 0.54 }] },

  // -----------------------
  // Low-Energy Positive
  // -----------------------
  "Content": { emotionLabel: "Content", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.78 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.66 }, { needId: "PURPOSE_MEANING", weight: 0.44 }] },
  "Calm": { emotionLabel: "Calm", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.82 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.58 }] },
  "Relaxed": { emotionLabel: "Relaxed", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.82 }, { needId: "REST_RECOVERY", weight: 0.70 }, { needId: "SAFETY_SECURITY", weight: 0.50 }] },
  "Peaceful": { emotionLabel: "Peaceful", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.82 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.70 }, { needId: "COMFORT_EASE", weight: 0.52 }] },
  "Serene": { emotionLabel: "Serene", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.78 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.68 }, { needId: "COMFORT_EASE", weight: 0.56 }] },
  "Tranquil": { emotionLabel: "Tranquil", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.76 }, { needId: "COMFORT_EASE", weight: 0.66 }, { needId: "REST_RECOVERY", weight: 0.54 }] },
  "At ease": { emotionLabel: "At ease", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.72 }, { needId: "COMFORT_EASE", weight: 0.70 }, { needId: "TRUST_RELIABILITY", weight: 0.52 }] },
  "Comfortable": { emotionLabel: "Comfortable", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.86 }, { needId: "SAFETY_SECURITY", weight: 0.62 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Cozy": { emotionLabel: "Cozy", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.82 }, { needId: "SAFETY_SECURITY", weight: 0.66 }, { needId: "REST_RECOVERY", weight: 0.56 }] },
  "Mellow": { emotionLabel: "Mellow", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.74 }, { needId: "REST_RECOVERY", weight: 0.62 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.52 }] },
  "Refreshed": { emotionLabel: "Refreshed", needState: "met", links: [{ needId: "REST_RECOVERY", weight: 0.88 }, { needId: "COMFORT_EASE", weight: 0.58 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.40 }] },
  "Relieved": { emotionLabel: "Relieved", needState: "met", links: [{ needId: "CLOSURE_RESOLUTION", weight: 0.86 }, { needId: "SAFETY_SECURITY", weight: 0.62 }, { needId: "COMFORT_EASE", weight: 0.50 }] },
  "Unburdened": { emotionLabel: "Unburdened", needState: "met", links: [{ needId: "CLOSURE_RESOLUTION", weight: 0.78 }, { needId: "COMFORT_EASE", weight: 0.66 }, { needId: "INTEGRITY_ALIGNMENT", weight: 0.52 }] },
  "Reassured": { emotionLabel: "Reassured", needState: "met", links: [{ needId: "TRUST_RELIABILITY", weight: 0.84 }, { needId: "SAFETY_SECURITY", weight: 0.66 }, { needId: "SUPPORT_HELP", weight: 0.54 }] },
  "Balanced": { emotionLabel: "Balanced", needState: "met", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.70 }, { needId: "CONTROL_INFLUENCE", weight: 0.58 }, { needId: "COMFORT_EASE", weight: 0.56 }] },
  "Centered": { emotionLabel: "Centered", needState: "met", links: [{ needId: "CONTROL_INFLUENCE", weight: 0.66 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.52 }] },
  "Grounded": { emotionLabel: "Grounded", needState: "met", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.72 }, { needId: "SAFETY_SECURITY", weight: 0.64 }, { needId: "CONTROL_INFLUENCE", weight: 0.50 }] },
  "Blissful": { emotionLabel: "Blissful", needState: "met", links: [{ needId: "COMFORT_EASE", weight: 0.76 }, { needId: "LOVE_AFFECTION", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.58 }] },
  "Lighthearted": { emotionLabel: "Lighthearted", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.66 }, { needId: "FUN_PLAY", weight: 0.62 }, { needId: "COMFORT_EASE", weight: 0.56 }] },
  "Loved": { emotionLabel: "Loved", needState: "met", links: [{ needId: "LOVE_AFFECTION", weight: 0.90 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.70 }, { needId: "BELONGING_INCLUSION", weight: 0.56 }] },
  "Loving": { emotionLabel: "Loving", needState: "met", links: [{ needId: "LOVE_AFFECTION", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "PURPOSE_MEANING", weight: 0.44 }] },
  "Affectionate": { emotionLabel: "Affectionate", needState: "met", links: [{ needId: "LOVE_AFFECTION", weight: 0.82 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.44 }] },
  "Tender": { emotionLabel: "Tender", needState: "met", links: [{ needId: "LOVE_AFFECTION", weight: 0.76 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.46 }] },
  "Warm": { emotionLabel: "Warm", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.70 }, { needId: "LOVE_AFFECTION", weight: 0.66 }, { needId: "BELONGING_INCLUSION", weight: 0.50 }] },
  "Accepted": { emotionLabel: "Accepted", needState: "met", links: [{ needId: "BELONGING_INCLUSION", weight: 0.88 }, { needId: "RESPECT_DIGNITY", weight: 0.62 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.58 }] },
  "Appreciated": { emotionLabel: "Appreciated", needState: "met", links: [{ needId: "RECOGNITION_VALUE", weight: 0.86 }, { needId: "RESPECT_DIGNITY", weight: 0.60 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.50 }] },
  "Valued": { emotionLabel: "Valued", needState: "met", links: [{ needId: "RECOGNITION_VALUE", weight: 0.88 }, { needId: "SELF_WORTH", weight: 0.62 }, { needId: "BELONGING_INCLUSION", weight: 0.46 }] },
  "Respected": { emotionLabel: "Respected", needState: "met", links: [{ needId: "RESPECT_DIGNITY", weight: 0.90 }, { needId: "RECOGNITION_VALUE", weight: 0.64 }, { needId: "BELONGING_INCLUSION", weight: 0.40 }] },
  "Comforted": { emotionLabel: "Comforted", needState: "met", links: [{ needId: "SUPPORT_HELP", weight: 0.82 }, { needId: "LOVE_AFFECTION", weight: 0.60 }, { needId: "SAFETY_SECURITY", weight: 0.56 }] },
  "Connected": { emotionLabel: "Connected", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.90 }, { needId: "BELONGING_INCLUSION", weight: 0.66 }, { needId: "TRUST_RELIABILITY", weight: 0.44 }] },
  "Belonging": { emotionLabel: "Belonging", needState: "met", links: [{ needId: "BELONGING_INCLUSION", weight: 0.92 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.64 }, { needId: "RESPECT_DIGNITY", weight: 0.40 }] },
  "Welcomed": { emotionLabel: "Welcomed", needState: "met", links: [{ needId: "BELONGING_INCLUSION", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.44 }] },
  "Nurtured": { emotionLabel: "Nurtured", needState: "met", links: [{ needId: "SUPPORT_HELP", weight: 0.84 }, { needId: "LOVE_AFFECTION", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.50 }] },
  "Supported": { emotionLabel: "Supported", needState: "met", links: [{ needId: "SUPPORT_HELP", weight: 0.90 }, { needId: "TRUST_RELIABILITY", weight: 0.56 }, { needId: "BELONGING_INCLUSION", weight: 0.46 }] },
  "Understood": { emotionLabel: "Understood", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.80 }, { needId: "RESPECT_DIGNITY", weight: 0.54 }, { needId: "TRUST_RELIABILITY", weight: 0.52 }] },
  "Validated": { emotionLabel: "Validated", needState: "met", links: [{ needId: "RESPECT_DIGNITY", weight: 0.78 }, { needId: "RECOGNITION_VALUE", weight: 0.60 }, { needId: "BELONGING_INCLUSION", weight: 0.48 }] },
  "Trusting": { emotionLabel: "Trusting", needState: "met", links: [{ needId: "TRUST_RELIABILITY", weight: 0.90 }, { needId: "SAFETY_SECURITY", weight: 0.62 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.46 }] },
  "Open-hearted": { emotionLabel: "Open-hearted", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.74 }, { needId: "TRUST_RELIABILITY", weight: 0.64 }, { needId: "LOVE_AFFECTION", weight: 0.56 }] },
  "Safe": { emotionLabel: "Safe", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.92 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.60 }, { needId: "TRUST_RELIABILITY", weight: 0.44 }] },
  "Secure": { emotionLabel: "Secure", needState: "met", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.86 }, { needId: "SAFETY_SECURITY", weight: 0.74 }, { needId: "CONTROL_INFLUENCE", weight: 0.40 }] },
  "Fulfilled": { emotionLabel: "Fulfilled", needState: "met", links: [{ needId: "PURPOSE_MEANING", weight: 0.86 }, { needId: "COMPETENCE_MASTERY", weight: 0.58 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.46 }] },
  "Satisfied": { emotionLabel: "Satisfied", needState: "met", links: [{ needId: "CLOSURE_RESOLUTION", weight: 0.72 }, { needId: "COMFORT_EASE", weight: 0.66 }, { needId: "COMPETENCE_MASTERY", weight: 0.52 }] },
  "Grateful": { emotionLabel: "Grateful", needState: "met", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.68 }, { needId: "SUPPORT_HELP", weight: 0.62 }, { needId: "RECOGNITION_VALUE", weight: 0.44 }] },
  "Thankful": { emotionLabel: "Thankful", needState: "met", links: [{ needId: "SUPPORT_HELP", weight: 0.64 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.60 }, { needId: "TRUST_RELIABILITY", weight: 0.44 }] },
  "Blessed": { emotionLabel: "Blessed", needState: "met", links: [{ needId: "SAFETY_SECURITY", weight: 0.68 }, { needId: "SUPPORT_HELP", weight: 0.58 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.50 }] },

  // -----------------------
  // Low-Energy Negative
  // -----------------------
  "Sad": { emotionLabel: "Sad", needState: "unmet", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.72 }, { needId: "COMFORT_EASE", weight: 0.62 }, { needId: "PURPOSE_MEANING", weight: 0.54 }] },
  "Unhappy": { emotionLabel: "Unhappy", needState: "unmet", links: [{ needId: "COMFORT_EASE", weight: 0.70 }, { needId: "PURPOSE_MEANING", weight: 0.56 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.44 }] },
  "Down": { emotionLabel: "Down", needState: "unmet", links: [{ needId: "REST_RECOVERY", weight: 0.66 }, { needId: "PURPOSE_MEANING", weight: 0.56 }, { needId: "SUPPORT_HELP", weight: 0.50 }] },
  "Gloomy": { emotionLabel: "Gloomy", needState: "unmet", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.66 }, { needId: "PURPOSE_MEANING", weight: 0.60 }, { needId: "COMFORT_EASE", weight: 0.44 }] },
  "Melancholy": { emotionLabel: "Melancholy", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.64 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.58 }, { needId: "COMFORT_EASE", weight: 0.44 }] },
  "Discouraged": { emotionLabel: "Discouraged", needState: "unmet", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.74 }, { needId: "RECOGNITION_VALUE", weight: 0.50 }, { needId: "SUPPORT_HELP", weight: 0.46 }] },
  "Disappointed": { emotionLabel: "Disappointed", needState: "unmet", links: [{ needId: "CLOSURE_RESOLUTION", weight: 0.62 }, { needId: "PURPOSE_MEANING", weight: 0.56 }, { needId: "RECOGNITION_VALUE", weight: 0.44 }] },
  "Disheartened": { emotionLabel: "Disheartened", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.70 }, { needId: "COMPETENCE_MASTERY", weight: 0.56 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Dejected": { emotionLabel: "Dejected", needState: "unmet", links: [{ needId: "SELF_WORTH", weight: 0.66 }, { needId: "RECOGNITION_VALUE", weight: 0.56 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Resigned": { emotionLabel: "Resigned", needState: "unmet", links: [{ needId: "AUTONOMY_CHOICE", weight: 0.70 }, { needId: "CONTROL_INFLUENCE", weight: 0.62 }, { needId: "PURPOSE_MEANING", weight: 0.44 }] },
  "Hopeless": { emotionLabel: "Hopeless", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.80 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.58 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Helpless": { emotionLabel: "Helpless", needState: "unmet", links: [{ needId: "CONTROL_INFLUENCE", weight: 0.82 }, { needId: "SUPPORT_HELP", weight: 0.56 }, { needId: "COMPETENCE_MASTERY", weight: 0.44 }] },
  "Weary": { emotionLabel: "Weary", needState: "unmet", links: [{ needId: "REST_RECOVERY", weight: 0.84 }, { needId: "SUPPORT_HELP", weight: 0.50 }, { needId: "COMFORT_EASE", weight: 0.44 }] },
  "Miserable": { emotionLabel: "Miserable", needState: "unmet", links: [{ needId: "COMFORT_EASE", weight: 0.82 }, { needId: "SAFETY_SECURITY", weight: 0.50 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Devastated": { emotionLabel: "Devastated", needState: "unmet", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "PURPOSE_MEANING", weight: 0.62 }, { needId: "SUPPORT_HELP", weight: 0.56 }] },
  "Heartbroken": { emotionLabel: "Heartbroken", needState: "unmet", links: [{ needId: "LOVE_AFFECTION", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.70 }, { needId: "SUPPORT_HELP", weight: 0.50 }] },
  "Grieving": { emotionLabel: "Grieving", needState: "unmet", links: [{ needId: "LOVE_AFFECTION", weight: 0.74 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.68 }, { needId: "PURPOSE_MEANING", weight: 0.50 }] },
  "Lost": { emotionLabel: "Lost", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.82 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.54 }, { needId: "CONTROL_INFLUENCE", weight: 0.44 }] },
  "Trapped": { emotionLabel: "Trapped", needState: "unmet", links: [{ needId: "FREEDOM_SPACE", weight: 0.86 }, { needId: "AUTONOMY_CHOICE", weight: 0.66 }, { needId: "CONTROL_INFLUENCE", weight: 0.52 }] },
  "Upset": { emotionLabel: "Upset", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.58 }, { needId: "RESPECT_DIGNITY", weight: 0.56 }, { needId: "CLOSURE_RESOLUTION", weight: 0.50 }] },

  "Lonely": { emotionLabel: "Lonely", needState: "unmet", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.90 }, { needId: "BELONGING_INCLUSION", weight: 0.66 }, { needId: "LOVE_AFFECTION", weight: 0.50 }] },
  "Alone": { emotionLabel: "Alone", needState: "unmet", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.82 }, { needId: "SUPPORT_HELP", weight: 0.56 }, { needId: "BELONGING_INCLUSION", weight: 0.50 }] },
  "Isolated": { emotionLabel: "Isolated", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.84 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.64 }, { needId: "SUPPORT_HELP", weight: 0.52 }] },
  "Abandoned": { emotionLabel: "Abandoned", needState: "unmet", links: [{ needId: "TRUST_RELIABILITY", weight: 0.78 }, { needId: "LOVE_AFFECTION", weight: 0.66 }, { needId: "SUPPORT_HELP", weight: 0.58 }] },
  "Unwanted": { emotionLabel: "Unwanted", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.80 }, { needId: "RECOGNITION_VALUE", weight: 0.62 }, { needId: "SELF_WORTH", weight: 0.50 }] },
  "Unloved": { emotionLabel: "Unloved", needState: "unmet", links: [{ needId: "LOVE_AFFECTION", weight: 0.88 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.66 }, { needId: "BELONGING_INCLUSION", weight: 0.54 }] },
  "Rejected": { emotionLabel: "Rejected", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.90 }, { needId: "RESPECT_DIGNITY", weight: 0.56 }, { needId: "SELF_WORTH", weight: 0.50 }] },
  "Shunned": { emotionLabel: "Shunned", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.90 }, { needId: "RESPECT_DIGNITY", weight: 0.60 }, { needId: "TRUST_RELIABILITY", weight: 0.44 }] },
  "Excluded": { emotionLabel: "Excluded", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.92 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.58 }, { needId: "RECOGNITION_VALUE", weight: 0.44 }] },
  "Alienated": { emotionLabel: "Alienated", needState: "unmet", links: [{ needId: "BELONGING_INCLUSION", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.60 }, { needId: "RESPECT_DIGNITY", weight: 0.44 }] },
  "Neglected": { emotionLabel: "Neglected", needState: "unmet", links: [{ needId: "SUPPORT_HELP", weight: 0.80 }, { needId: "LOVE_AFFECTION", weight: 0.56 }, { needId: "RECOGNITION_VALUE", weight: 0.46 }] },
  "Invisible": { emotionLabel: "Invisible", needState: "unmet", links: [{ needId: "RECOGNITION_VALUE", weight: 0.84 }, { needId: "BELONGING_INCLUSION", weight: 0.58 }, { needId: "RESPECT_DIGNITY", weight: 0.46 }] },
  "Hurt": { emotionLabel: "Hurt", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.66 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.56 }, { needId: "TRUST_RELIABILITY", weight: 0.54 }] },
  "Betrayed": { emotionLabel: "Betrayed", needState: "unmet", links: [{ needId: "TRUST_RELIABILITY", weight: 0.90 }, { needId: "RESPECT_DIGNITY", weight: 0.56 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.50 }] },
  "Longing": { emotionLabel: "Longing", needState: "unmet", links: [{ needId: "RELATEDNESS_CONNECTION", weight: 0.82 }, { needId: "LOVE_AFFECTION", weight: 0.66 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] },

  "Ashamed": { emotionLabel: "Ashamed", needState: "unmet", links: [{ needId: "SELF_WORTH", weight: 0.80 }, { needId: "RESPECT_DIGNITY", weight: 0.72 }, { needId: "BELONGING_INCLUSION", weight: 0.50 }] },
  "Embarrassed": { emotionLabel: "Embarrassed", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.70 }, { needId: "SELF_WORTH", weight: 0.60 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] },
  "Humiliated": { emotionLabel: "Humiliated", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.92 }, { needId: "SELF_WORTH", weight: 0.66 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] },
  "Guilty": { emotionLabel: "Guilty", needState: "unmet", links: [{ needId: "INTEGRITY_ALIGNMENT", weight: 0.90 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.54 }, { needId: "CLOSURE_RESOLUTION", weight: 0.44 }] },
  "Regretful": { emotionLabel: "Regretful", needState: "unmet", links: [{ needId: "INTEGRITY_ALIGNMENT", weight: 0.76 }, { needId: "CONTROL_INFLUENCE", weight: 0.56 }, { needId: "CLOSURE_RESOLUTION", weight: 0.50 }] },
  "Worthless": { emotionLabel: "Worthless", needState: "unmet", links: [{ needId: "SELF_WORTH", weight: 0.92 }, { needId: "RECOGNITION_VALUE", weight: 0.56 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] },
  "Unworthy": { emotionLabel: "Unworthy", needState: "unmet", links: [{ needId: "SELF_WORTH", weight: 0.90 }, { needId: "LOVE_AFFECTION", weight: 0.50 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] },
  "Inadequate": { emotionLabel: "Inadequate", needState: "unmet", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.86 }, { needId: "SELF_WORTH", weight: 0.58 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },

  "Empty": { emotionLabel: "Empty", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.86 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.50 }, { needId: "NOVELTY_STIMULATION", weight: 0.44 }] },
  "Numb": { emotionLabel: "Numb", needState: "unmet", links: [{ needId: "REST_RECOVERY", weight: 0.66 }, { needId: "SUPPORT_HELP", weight: 0.56 }, { needId: "SAFETY_SECURITY", weight: 0.44 }] },
  "Apathetic": { emotionLabel: "Apathetic", needState: "unmet", links: [{ needId: "PURPOSE_MEANING", weight: 0.78 }, { needId: "NOVELTY_STIMULATION", weight: 0.56 }, { needId: "AUTONOMY_CHOICE", weight: 0.44 }] },
  "Bored": { emotionLabel: "Bored", needState: "unmet", links: [{ needId: "NOVELTY_STIMULATION", weight: 0.88 }, { needId: "PURPOSE_MEANING", weight: 0.58 }, { needId: "GROWTH_LEARNING", weight: 0.44 }] },

  // -----------------------
  // High-Energy Negative
  // -----------------------
  "Annoyed": { emotionLabel: "Annoyed", needState: "unmet", links: [{ needId: "COMFORT_EASE", weight: 0.70 }, { needId: "AUTONOMY_CHOICE", weight: 0.56 }, { needId: "RESPECT_DIGNITY", weight: 0.44 }] },
  "Irritated": { emotionLabel: "Irritated", needState: "unmet", links: [{ needId: "COMFORT_EASE", weight: 0.66 }, { needId: "AUTONOMY_CHOICE", weight: 0.58 }, { needId: "RESPECT_DIGNITY", weight: 0.46 }] },
  "Frustrated": { emotionLabel: "Frustrated", needState: "unmet", links: [{ needId: "COMPETENCE_MASTERY", weight: 0.82 }, { needId: "CONTROL_INFLUENCE", weight: 0.62 }, { needId: "AUTONOMY_CHOICE", weight: 0.46 }] },
  "Aggravated": { emotionLabel: "Aggravated", needState: "unmet", links: [{ needId: "AUTONOMY_CHOICE", weight: 0.66 }, { needId: "COMFORT_EASE", weight: 0.56 }, { needId: "CONTROL_INFLUENCE", weight: 0.50 }] },
  "Exasperated": { emotionLabel: "Exasperated", needState: "unmet", links: [{ needId: "CONTROL_INFLUENCE", weight: 0.70 }, { needId: "AUTONOMY_CHOICE", weight: 0.60 }, { needId: "COMFORT_EASE", weight: 0.44 }] },
  "Indignant": { emotionLabel: "Indignant", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.90 }, { needId: "RESPECT_DIGNITY", weight: 0.60 }, { needId: "AUTONOMY_CHOICE", weight: 0.40 }] },
  "Bitter": { emotionLabel: "Bitter", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.74 }, { needId: "RECOGNITION_VALUE", weight: 0.62 }, { needId: "CLOSURE_RESOLUTION", weight: 0.50 }] },
  "Resentful": { emotionLabel: "Resentful", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.78 }, { needId: "RECOGNITION_VALUE", weight: 0.60 }, { needId: "RESPECT_DIGNITY", weight: 0.44 }] },
  "Angry": { emotionLabel: "Angry", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.76 }, { needId: "FAIRNESS_JUSTICE", weight: 0.70 }, { needId: "AUTONOMY_CHOICE", weight: 0.56 }] },
  "Mad": { emotionLabel: "Mad", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.66 }, { needId: "AUTONOMY_CHOICE", weight: 0.60 }, { needId: "FAIRNESS_JUSTICE", weight: 0.54 }] },
  "Grumpy": { emotionLabel: "Grumpy", needState: "unmet", links: [{ needId: "REST_RECOVERY", weight: 0.70 }, { needId: "COMFORT_EASE", weight: 0.58 }, { needId: "AUTONOMY_CHOICE", weight: 0.40 }] },
  "Impatient": { emotionLabel: "Impatient", needState: "unmet", links: [{ needId: "CONTROL_INFLUENCE", weight: 0.70 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.50 }, { needId: "COMFORT_EASE", weight: 0.46 }] },
  "Fuming": { emotionLabel: "Fuming", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.70 }, { needId: "FAIRNESS_JUSTICE", weight: 0.66 }, { needId: "CLOSURE_RESOLUTION", weight: 0.46 }] },
  "Hateful": { emotionLabel: "Hateful", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.62 }, { needId: "SAFETY_SECURITY", weight: 0.56 }, { needId: "RESPECT_DIGNITY", weight: 0.50 }] },
  "Contemptuous": { emotionLabel: "Contemptuous", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.66 }, { needId: "FAIRNESS_JUSTICE", weight: 0.58 }, { needId: "SELF_WORTH", weight: 0.44 }] },
  "Spiteful": { emotionLabel: "Spiteful", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.70 }, { needId: "RESPECT_DIGNITY", weight: 0.56 }, { needId: "SELF_WORTH", weight: 0.44 }] },
  "Vengeful": { emotionLabel: "Vengeful", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.84 }, { needId: "RESPECT_DIGNITY", weight: 0.52 }, { needId: "CLOSURE_RESOLUTION", weight: 0.44 }] },
  "Aggressive": { emotionLabel: "Aggressive", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.58 }, { needId: "AUTONOMY_CHOICE", weight: 0.56 }, { needId: "RESPECT_DIGNITY", weight: 0.52 }] },
  "Furious": { emotionLabel: "Furious", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.80 }, { needId: "RESPECT_DIGNITY", weight: 0.66 }, { needId: "AUTONOMY_CHOICE", weight: 0.50 }] },
  "Enraged": { emotionLabel: "Enraged", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.82 }, { needId: "RESPECT_DIGNITY", weight: 0.66 }, { needId: "CONTROL_INFLUENCE", weight: 0.46 }] },
  "Outraged": { emotionLabel: "Outraged", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.92 }, { needId: "RESPECT_DIGNITY", weight: 0.54 }, { needId: "INTEGRITY_ALIGNMENT", weight: 0.44 }] },
  "Livid": { emotionLabel: "Livid", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.74 }, { needId: "FAIRNESS_JUSTICE", weight: 0.70 }, { needId: "AUTONOMY_CHOICE", weight: 0.44 }] },
  "Irate": { emotionLabel: "Irate", needState: "unmet", links: [{ needId: "RESPECT_DIGNITY", weight: 0.70 }, { needId: "FAIRNESS_JUSTICE", weight: 0.66 }, { needId: "CONTROL_INFLUENCE", weight: 0.46 }] },
  "Infuriated": { emotionLabel: "Infuriated", needState: "unmet", links: [{ needId: "FAIRNESS_JUSTICE", weight: 0.78 }, { needId: "AUTONOMY_CHOICE", weight: 0.60 }, { needId: "RESPECT_DIGNITY", weight: 0.54 }] },

  "Uneasy": { emotionLabel: "Uneasy", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.76 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.60 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Nervous": { emotionLabel: "Nervous", needState: "unmet", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.68 }, { needId: "SAFETY_SECURITY", weight: 0.58 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Worried": { emotionLabel: "Worried", needState: "unmet", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.74 }, { needId: "CONTROL_INFLUENCE", weight: 0.56 }, { needId: "SAFETY_SECURITY", weight: 0.52 }] },
  "Apprehensive": { emotionLabel: "Apprehensive", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.70 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.62 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Insecure": { emotionLabel: "Insecure", needState: "unmet", links: [{ needId: "SELF_WORTH", weight: 0.76 }, { needId: "BELONGING_INCLUSION", weight: 0.56 }, { needId: "SAFETY_SECURITY", weight: 0.50 }] },
  "Vulnerable": { emotionLabel: "Vulnerable", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.74 }, { needId: "SUPPORT_HELP", weight: 0.56 }, { needId: "TRUST_RELIABILITY", weight: 0.50 }] },
  "Threatened": { emotionLabel: "Threatened", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.90 }, { needId: "CONTROL_INFLUENCE", weight: 0.56 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Unsafe": { emotionLabel: "Unsafe", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.92 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.56 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Afraid": { emotionLabel: "Afraid", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.90 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.58 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Scared": { emotionLabel: "Scared", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.90 }, { needId: "CONTROL_INFLUENCE", weight: 0.54 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Frightened": { emotionLabel: "Frightened", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.90 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.54 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Startled": { emotionLabel: "Startled", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.82 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.62 }, { needId: "CONTROL_INFLUENCE", weight: 0.40 }] },
  "Panicked": { emotionLabel: "Panicked", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.92 }, { needId: "CONTROL_INFLUENCE", weight: 0.58 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Anxious": { emotionLabel: "Anxious", needState: "unmet", links: [{ needId: "STABILITY_PREDICTABILITY", weight: 0.80 }, { needId: "SAFETY_SECURITY", weight: 0.62 }, { needId: "CONTROL_INFLUENCE", weight: 0.44 }] },
  "Stressed": { emotionLabel: "Stressed", needState: "unmet", links: [{ needId: "CONTROL_INFLUENCE", weight: 0.70 }, { needId: "SUPPORT_HELP", weight: 0.56 }, { needId: "REST_RECOVERY", weight: 0.50 }] },
  "Overwhelmed": { emotionLabel: "Overwhelmed", needState: "unmet", links: [{ needId: "SUPPORT_HELP", weight: 0.70 }, { needId: "CONTROL_INFLUENCE", weight: 0.62 }, { needId: "REST_RECOVERY", weight: 0.56 }] },
  "Paranoid": { emotionLabel: "Paranoid", needState: "unmet", links: [{ needId: "TRUST_RELIABILITY", weight: 0.78 }, { needId: "SAFETY_SECURITY", weight: 0.62 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Horrified": { emotionLabel: "Horrified", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.86 }, { needId: "INTEGRITY_ALIGNMENT", weight: 0.52 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.44 }] },
  "Terrified": { emotionLabel: "Terrified", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.96 }, { needId: "SUPPORT_HELP", weight: 0.50 }, { needId: "CONTROL_INFLUENCE", weight: 0.44 }] },
  "Petrified": { emotionLabel: "Petrified", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.96 }, { needId: "CONTROL_INFLUENCE", weight: 0.50 }, { needId: "SUPPORT_HELP", weight: 0.44 }] },
  "Jealous": { emotionLabel: "Jealous", needState: "unmet", links: [{ needId: "LOVE_AFFECTION", weight: 0.74 }, { needId: "SAFETY_SECURITY", weight: 0.54 }, { needId: "SELF_WORTH", weight: 0.50 }] },
  "Envious": { emotionLabel: "Envious", needState: "unmet", links: [{ needId: "RECOGNITION_VALUE", weight: 0.74 }, { needId: "FAIRNESS_JUSTICE", weight: 0.56 }, { needId: "SELF_WORTH", weight: 0.50 }] },
  "Timid": { emotionLabel: "Timid", needState: "unmet", links: [{ needId: "SAFETY_SECURITY", weight: 0.70 }, { needId: "SELF_WORTH", weight: 0.56 }, { needId: "BELONGING_INCLUSION", weight: 0.44 }] }
};

// -----------------------------
// Normalization + fallback logic
// -----------------------------
function norm(label: string): string {
  return label.trim().toLowerCase().replace(/\s+/g, " ");
}

const DEFAULTS: Record<EmotionItem["quadrant"], NeedLink[]> = {
  high_pleasant: [
    { needId: "NOVELTY_STIMULATION", weight: 0.55 },
    { needId: "PURPOSE_MEANING", weight: 0.50 },
    { needId: "RELATEDNESS_CONNECTION", weight: 0.45 }
  ],
  low_pleasant: [
    { needId: "SAFETY_SECURITY", weight: 0.55 },
    { needId: "COMFORT_EASE", weight: 0.50 },
    { needId: "RELATEDNESS_CONNECTION", weight: 0.45 }
  ],
  low_unpleasant: [
    { needId: "RELATEDNESS_CONNECTION", weight: 0.55 },
    { needId: "PURPOSE_MEANING", weight: 0.50 },
    { needId: "SUPPORT_HELP", weight: 0.45 }
  ],
  high_unpleasant: [
    { needId: "SAFETY_SECURITY", weight: 0.55 },
    { needId: "RESPECT_DIGNITY", weight: 0.50 },
    { needId: "CONTROL_INFLUENCE", weight: 0.45 }
  ]
};

// Simple keyword rules for coverage (used only if no explicit mapping)
const KEYWORD_RULES: Array<{ match: RegExp; links: NeedLink[] }> = [
  { match: /\b(anxious|worried|nervous|panicked|afraid|scared|terrified|petrified|uneasy|apprehensive|threatened|unsafe|vulnerable)\b/i, links: [{ needId: "SAFETY_SECURITY", weight: 0.85 }, { needId: "STABILITY_PREDICTABILITY", weight: 0.60 }, { needId: "SUPPORT_HELP", weight: 0.45 }] },
  { match: /\b(angry|furious|enraged|outraged|livid|irate|infuriated|resentful|indignant|bitter|fuming)\b/i, links: [{ needId: "RESPECT_DIGNITY", weight: 0.70 }, { needId: "FAIRNESS_JUSTICE", weight: 0.65 }, { needId: "AUTONOMY_CHOICE", weight: 0.50 }] },
  { match: /\b(lonely|alone|isolated|excluded|rejected|shunned|alienated|unwanted|unloved)\b/i, links: [{ needId: "BELONGING_INCLUSION", weight: 0.85 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.65 }, { needId: "LOVE_AFFECTION", weight: 0.45 }] },
  { match: /\b(ashamed|humiliated|embarrassed|worthless|unworthy|inadequate)\b/i, links: [{ needId: "SELF_WORTH", weight: 0.80 }, { needId: "RESPECT_DIGNITY", weight: 0.65 }, { needId: "BELONGING_INCLUSION", weight: 0.45 }] },
  { match: /\b(guilty|regretful)\b/i, links: [{ needId: "INTEGRITY_ALIGNMENT", weight: 0.85 }, { needId: "CLOSURE_RESOLUTION", weight: 0.55 }, { needId: "RELATEDNESS_CONNECTION", weight: 0.40 }] },
  { match: /\b(bored|apathetic)\b/i, links: [{ needId: "NOVELTY_STIMULATION", weight: 0.80 }, { needId: "PURPOSE_MEANING", weight: 0.55 }, { needId: "GROWTH_LEARNING", weight: 0.40 }] },
  { match: /\b(weary|exhausted|numb|depleted)\b/i, links: [{ needId: "REST_RECOVERY", weight: 0.85 }, { needId: "SUPPORT_HELP", weight: 0.50 }, { needId: "COMFORT_EASE", weight: 0.40 }] },
  { match: /\b(confident|proud|triumphant|jubilant)\b/i, links: [{ needId: "COMPETENCE_MASTERY", weight: 0.75 }, { needId: "RECOGNITION_VALUE", weight: 0.65 }, { needId: "SELF_WORTH", weight: 0.45 }] },
  { match: /\b(inspired|intrigued|amazed)\b/i, links: [{ needId: "GROWTH_LEARNING", weight: 0.80 }, { needId: "NOVELTY_STIMULATION", weight: 0.60 }, { needId: "PURPOSE_MEANING", weight: 0.40 }] }
];

export function getNeedLinksForEmotion(emotion: EmotionItem): { needState: "met" | "unmet"; links: NeedLink[] } {
  const key = norm(emotion.label);

  // explicit match by normalized key
  const explicit = Object.values(EXPLICIT).find((m) => norm(m.emotionLabel) === key);
  if (explicit) return { needState: explicit.needState, links: explicit.links };

  // keyword fallback
  for (const rule of KEYWORD_RULES) {
    if (rule.match.test(emotion.label)) {
      const needState: "met" | "unmet" =
        emotion.quadrant === "high_pleasant" || emotion.quadrant === "low_pleasant" ? "met" : "unmet";
      return { needState, links: rule.links };
    }
  }

  // quadrant defaults (never empty)
  const needState: "met" | "unmet" =
    emotion.quadrant === "high_pleasant" || emotion.quadrant === "low_pleasant" ? "met" : "unmet";
  return { needState, links: DEFAULTS[emotion.quadrant] };
}

/**
 * Suggested needs for 1–3 selected emotions.
 * Scores sum weights; reasons are human-friendly and non-clinical ("often linked to…").
 */
export function suggestNeeds(selectedEmotions: EmotionItem[], topN = 8): NeedSuggestion[] {
  const bucket = new Map<NeedId, { score: number; reasons: Set<string> }>();

  for (const e of selectedEmotions) {
    const { links } = getNeedLinksForEmotion(e);
    for (const link of links) {
      const curr = bucket.get(link.needId) ?? { score: 0, reasons: new Set<string>() };
      curr.score += link.weight;
      curr.reasons.add(`Often linked to feeling ${e.label.toLowerCase()}`);
      bucket.set(link.needId, curr);
    }
  }

  return Array.from(bucket.entries())
    .map(([needId, v]) => ({
      needId,
      score: Number(v.score.toFixed(3)),
      reasons: Array.from(v.reasons).slice(0, 3)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

/**
 * Convenience: for any emotion, return top 1–3 need IDs (for wiring downstream screens).
 */
export function topNeedIdsForEmotion(emotion: EmotionItem, count = 3): NeedId[] {
  const { links } = getNeedLinksForEmotion(emotion);
  return links
    .slice()
    .sort((a, b) => b.weight - a.weight)
    .slice(0, count)
    .map((l) => l.needId);
}

