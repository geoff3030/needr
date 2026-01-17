/**
 * Emotion Grid Data
 * Each quadrant is a 5×5 grid (25 emotions).
 * Center position [2][2] (0-indexed) is mildest, intensity increases outward.
 * Asterisk (*) in requirements indicates the center/mildest emotion.
 */

export type ColorZone = 'red' | 'blue' | 'yellow' | 'green';

export interface EmotionData {
  id: string;
  label: string;
  definition: string;
  example: string;
  colorZone: ColorZone;
  row: number;
  col: number;
  intensity: number; // 0 = mildest (center), higher = more intense
  linkedNeedIds: string[];
}

export interface EmotionQuadrant {
  zone: ColorZone;
  title: string;
  subtitle: string;
  emotions: EmotionData[][]; // 5x5 grid
}

// Calculate intensity based on distance from center (2,2)
function getIntensity(row: number, col: number): number {
  const centerRow = 2;
  const centerCol = 2;
  return Math.max(Math.abs(row - centerRow), Math.abs(col - centerCol));
}

// Helper to create emotion with common fields
function createEmotion(
  id: string,
  label: string,
  definition: string,
  example: string,
  colorZone: ColorZone,
  row: number,
  col: number,
  linkedNeedIds: string[]
): EmotionData {
  return {
    id,
    label,
    definition,
    example,
    colorZone,
    row,
    col,
    intensity: getIntensity(row, col),
    linkedNeedIds,
  };
}

// ============================================================================
// HIGH ENERGY UNPLEASANT (RED ZONE)
// ============================================================================
const redEmotions: EmotionData[][] = [
  // Row 0 (top - most intense)
  [
    createEmotion('enraged', 'Enraged', 'Feeling extreme, uncontrollable anger that overwhelms rational thought.', 'You feel like exploding after being blindsided in a meeting.', 'red', 0, 0, ['safety', 'respect', 'boundaries', 'control']),
    createEmotion('furious', 'Furious', 'Intensely angry with a strong urge to act or confront.', 'Someone took credit for your work and you want to set the record straight.', 'red', 0, 1, ['respect', 'fairness', 'boundaries', 'autonomy']),
    createEmotion('agitated', 'Agitated', 'Feeling stirred up and unable to settle down mentally or physically.', 'You can\'t sit still while waiting for important results.', 'red', 0, 2, ['certainty', 'control', 'clarity', 'rest']),
    createEmotion('irritated', 'Irritated', 'Mildly annoyed by repeated small frustrations.', 'A coworker keeps interrupting while you\'re trying to focus.', 'red', 0, 3, ['boundaries', 'respect', 'control', 'autonomy']),
    createEmotion('annoyed', 'Annoyed', 'Feeling bothered by something that disrupts your flow.', 'An unnecessary meeting just got added to your calendar.', 'red', 0, 4, ['autonomy', 'control', 'progress', 'respect']),
  ],
  // Row 1
  [
    createEmotion('frustrated', 'Frustrated', 'Feeling blocked from achieving a goal despite your efforts.', 'You\'ve tried three approaches and nothing is working.', 'red', 1, 0, ['progress', 'competence', 'clarity', 'support']),
    createEmotion('tense', 'Tense', 'Feeling physically or mentally tight, often from stress or anticipation.', 'Your shoulders are up near your ears before a presentation.', 'red', 1, 1, ['safety', 'certainty', 'rest', 'control']),
    createEmotion('pressured', 'Pressured', 'Feeling pushed by external demands or deadlines.', 'Multiple stakeholders want updates and the deadline is tomorrow.', 'red', 1, 2, ['control', 'support', 'boundaries', 'rest']),
    createEmotion('on-edge', 'On Edge', 'Feeling like anything could tip you over into stronger emotion.', 'You\'re one more email away from losing your composure.', 'red', 1, 3, ['rest', 'safety', 'support', 'boundaries']),
    createEmotion('restless', 'Restless', 'Unable to relax, with energy that needs an outlet.', 'You keep checking your phone waiting for an important response.', 'red', 1, 4, ['clarity', 'certainty', 'progress', 'control']),
  ],
  // Row 2 (center row - contains mildest at position [2][2])
  [
    createEmotion('overwhelmed', 'Overwhelmed', 'Feeling buried by too many demands at once.', 'Your to-do list keeps growing faster than you can check things off.', 'red', 2, 0, ['rest', 'support', 'structure', 'clarity']),
    createEmotion('overstimulated', 'Overstimulated', 'Too much sensory or mental input making it hard to process.', 'The open office noise is making it impossible to concentrate.', 'red', 2, 1, ['rest', 'boundaries', 'control', 'clarity']),
    createEmotion('uneasy', 'Uneasy', 'A mild, general sense that something isn\'t quite right.', 'You have a vague sense of discomfort but can\'t pinpoint why.', 'red', 2, 2, ['safety', 'certainty', 'clarity', 'support']),
    createEmotion('nervous', 'Nervous', 'Feeling worried about an upcoming event or outcome.', 'You\'re about to present to a group of senior leaders.', 'red', 2, 3, ['confidence', 'competence', 'support', 'safety']),
    createEmotion('uptight', 'Uptight', 'Feeling rigid and unable to relax or go with the flow.', 'Every small deviation from the plan is bothering you today.', 'red', 2, 4, ['control', 'certainty', 'rest', 'structure']),
  ],
  // Row 3
  [
    createEmotion('anxious', 'Anxious', 'A heightened sense of unease or worry about what might happen next.', 'You\'re second-guessing every choice before a meeting.', 'red', 3, 0, ['safety', 'certainty', 'support', 'control']),
    createEmotion('jittery', 'Jittery', 'Physically shaky or restless from nerves or too much stimulation.', 'Your hands are trembling slightly before an interview.', 'red', 3, 1, ['safety', 'confidence', 'certainty', 'rest']),
    createEmotion('worried', 'Worried', 'Focused thinking about potential problems or negative outcomes.', 'You keep imagining what could go wrong with the project.', 'red', 3, 2, ['certainty', 'safety', 'control', 'support']),
    createEmotion('troubled', 'Troubled', 'Feeling disturbed by a problem that weighs on your mind.', 'A conflict at work keeps replaying in your thoughts.', 'red', 3, 3, ['understanding', 'support', 'clarity', 'safety']),
    createEmotion('concerned', 'Concerned', 'Caring attention toward a situation that may need addressing.', 'You noticed a teammate seems to be struggling.', 'red', 3, 4, ['connection', 'support', 'understanding', 'clarity']),
  ],
  // Row 4 (bottom - high intensity corners)
  [
    createEmotion('panicked', 'Panicked', 'Overwhelming fear that triggers fight-or-flight responses.', 'You realize you completely forgot about a major deadline.', 'red', 4, 0, ['safety', 'control', 'support', 'certainty']),
    createEmotion('alarmed', 'Alarmed', 'Sudden fear or concern about an unexpected threat.', 'You just got an urgent message from your manager.', 'red', 4, 1, ['safety', 'certainty', 'clarity', 'control']),
    createEmotion('shocked', 'Shocked', 'Stunned by unexpected news that disrupts your sense of normal.', 'You just learned about sudden layoffs at your company.', 'red', 4, 2, ['certainty', 'safety', 'understanding', 'support']),
    createEmotion('distressed', 'Distressed', 'Feeling extreme emotional pain or suffering.', 'A project you cared deeply about just got cancelled.', 'red', 4, 3, ['support', 'understanding', 'safety', 'hope']),
    createEmotion('turbulent', 'Turbulent', 'Emotions swirling chaotically, hard to pin down or control.', 'Everything feels unstable and you\'re not sure what you\'re feeling.', 'red', 4, 4, ['clarity', 'safety', 'support', 'rest']),
  ],
];

// ============================================================================
// LOW ENERGY UNPLEASANT (BLUE ZONE)
// ============================================================================
const blueEmotions: EmotionData[][] = [
  // Row 0 (top - most intense)
  [
    createEmotion('despairing', 'Despairing', 'Feeling complete loss of hope, as if nothing will ever improve.', 'You can\'t imagine things ever getting better after repeated rejections.', 'blue', 0, 0, ['hope', 'support', 'meaning', 'connection']),
    createEmotion('heavy', 'Heavy', 'Weighed down by emotional burden that makes everything feel harder.', 'Even simple tasks feel like they require enormous effort.', 'blue', 0, 1, ['rest', 'support', 'hope', 'acceptance']),
    createEmotion('hopeless', 'Hopeless', 'Believing that positive change is not possible.', 'You\'ve applied to so many jobs with no response that you\'re ready to give up.', 'blue', 0, 2, ['hope', 'support', 'meaning', 'progress']),
    createEmotion('empty', 'Empty', 'A hollow feeling, as if all emotion has been drained out.', 'You go through the motions but don\'t feel connected to anything.', 'blue', 0, 3, ['meaning', 'connection', 'hope', 'acceptance']),
    createEmotion('crushed', 'Crushed', 'Devastated by a loss or failure that feels catastrophic.', 'You didn\'t get the role you were certain was yours.', 'blue', 0, 4, ['support', 'acceptance', 'hope', 'understanding']),
  ],
  // Row 1
  [
    createEmotion('defeated', 'Defeated', 'Feeling like you\'ve lost a battle and lack the will to continue.', 'After the third rejection, you feel like giving up entirely.', 'blue', 1, 0, ['hope', 'support', 'competence', 'progress']),
    createEmotion('disappointed', 'Disappointed', 'Let down when something doesn\'t meet your expectations.', 'The promotion went to someone else after you worked so hard.', 'blue', 1, 1, ['acceptance', 'support', 'hope', 'understanding']),
    createEmotion('resigned', 'Resigned', 'Accepting an undesirable outcome without the energy to fight it.', 'You just say "okay" to everything now because resisting feels pointless.', 'blue', 1, 2, ['hope', 'autonomy', 'meaning', 'support']),
    createEmotion('drained', 'Drained', 'Depleted of energy as if your reserves have run completely dry.', 'You finished a big project and have nothing left to give.', 'blue', 1, 3, ['rest', 'support', 'boundaries', 'structure']),
    createEmotion('apathetic', 'Apathetic', 'Lacking interest or concern about things that normally matter.', 'You can\'t bring yourself to care about work tasks today.', 'blue', 1, 4, ['meaning', 'hope', 'connection', 'progress']),
  ],
  // Row 2 (center row - contains mildest at position [2][2])
  [
    createEmotion('lonely', 'Lonely', 'Feeling isolated and disconnected from others.', 'You eat lunch alone again and wish someone would reach out.', 'blue', 2, 0, ['connection', 'belonging', 'acceptance', 'support']),
    createEmotion('down', 'Down', 'Feeling lower than usual, like your spirits have dropped.', 'Nothing specific happened, but today everything feels dimmer.', 'blue', 2, 1, ['support', 'connection', 'hope', 'rest']),
    createEmotion('low', 'Low', 'A mild, general sense of reduced energy or mood.', 'You\'re not sad exactly, but not quite okay either.', 'blue', 2, 2, ['rest', 'support', 'hope', 'connection']),
    createEmotion('blue', 'Blue', 'Feeling mildly sad or melancholy without a clear cause.', 'The rainy weather matches your slightly gloomy mood.', 'blue', 2, 3, ['connection', 'hope', 'rest', 'support']),
    createEmotion('quiet', 'Quiet', 'Withdrawn and low-energy, not wanting to engage much.', 'You don\'t have much to say in the meeting today.', 'blue', 2, 4, ['rest', 'acceptance', 'boundaries', 'support']),
  ],
  // Row 3
  [
    createEmotion('discouraged', 'Discouraged', 'Losing confidence in your ability to succeed.', 'Each setback makes it harder to believe you\'ll reach your goal.', 'blue', 3, 0, ['hope', 'support', 'confidence', 'progress']),
    createEmotion('unmotivated', 'Unmotivated', 'Lacking the drive or desire to take action.', 'You know what you need to do, but can\'t find the energy to start.', 'blue', 3, 1, ['meaning', 'progress', 'support', 'clarity']),
    createEmotion('unfocused', 'Unfocused', 'Unable to concentrate or direct your attention effectively.', 'Your mind keeps wandering and you can\'t lock onto any task.', 'blue', 3, 2, ['clarity', 'rest', 'structure', 'support']),
    createEmotion('withdrawn', 'Withdrawn', 'Pulling back from others and social interaction.', 'You decline the team lunch and stay at your desk.', 'blue', 3, 3, ['safety', 'rest', 'boundaries', 'connection']),
    createEmotion('sluggish', 'Sluggish', 'Moving slowly, both physically and mentally.', 'Everything feels like wading through thick mud today.', 'blue', 3, 4, ['rest', 'progress', 'support', 'structure']),
  ],
  // Row 4 (bottom - high intensity corners)
  [
    createEmotion('sad', 'Sad', 'Feeling unhappy or sorrowful about something.', 'You miss a close colleague who just left the company.', 'blue', 4, 0, ['connection', 'support', 'acceptance', 'understanding']),
    createEmotion('sorrowful', 'Sorrowful', 'Deep sadness, often related to loss or grief.', 'A mentor who shaped your career has passed away.', 'blue', 4, 1, ['support', 'connection', 'acceptance', 'meaning']),
    createEmotion('heartache', 'Heartache', 'Emotional pain that feels almost physical in your chest.', 'A relationship you valued deeply has ended.', 'blue', 4, 2, ['support', 'connection', 'acceptance', 'understanding']),
    createEmotion('mourning', 'Mourning', 'Grieving a significant loss, taking time to process.', 'You\'re processing the end of a chapter in your career.', 'blue', 4, 3, ['support', 'acceptance', 'meaning', 'rest']),
    createEmotion('depleted', 'Depleted', 'Completely used up, with nothing left in reserve.', 'You gave everything to that project and now you\'re running on empty.', 'blue', 4, 4, ['rest', 'support', 'boundaries', 'structure']),
  ],
];

// ============================================================================
// HIGH ENERGY PLEASANT (YELLOW ZONE)
// ============================================================================
const yellowEmotions: EmotionData[][] = [
  // Row 0 (top - most intense)
  [
    createEmotion('ecstatic', 'Ecstatic', 'Overwhelmingly joyful, almost too happy to contain.', 'You just landed your dream job and can\'t stop smiling.', 'yellow', 0, 0, ['connection', 'meaning', 'progress', 'confidence']),
    createEmotion('elated', 'Elated', 'Lifted to a high state of happiness and pride.', 'Your proposal was approved and praised by leadership.', 'yellow', 0, 1, ['competence', 'progress', 'respect', 'confidence']),
    createEmotion('overjoyed', 'Overjoyed', 'Extremely happy, filled with more joy than expected.', 'A project you thought failed actually succeeded beyond measure.', 'yellow', 0, 2, ['hope', 'progress', 'meaning', 'connection']),
    createEmotion('thrilled', 'Thrilled', 'Excited and delighted by something wonderful.', 'You\'ve been invited to lead an exciting new initiative.', 'yellow', 0, 3, ['progress', 'growth', 'confidence', 'meaning']),
    createEmotion('jubilant', 'Jubilant', 'Showing great joy and triumph, often celebratory.', 'Your team just hit a major milestone worth celebrating.', 'yellow', 0, 4, ['connection', 'belonging', 'progress', 'competence']),
  ],
  // Row 1
  [
    createEmotion('exuberant', 'Exuberant', 'Energetically and visibly joyful, hard to hold back.', 'You\'re bubbling with ideas and can\'t wait to share them.', 'yellow', 1, 0, ['expression', 'connection', 'growth', 'progress']),
    createEmotion('excited', 'Excited', 'Feeling eager anticipation about something positive.', 'You\'re looking forward to starting a new project tomorrow.', 'yellow', 1, 1, ['progress', 'growth', 'meaning', 'hope']),
    createEmotion('enthusiastic', 'Enthusiastic', 'Showing intense and eager enjoyment or interest.', 'You\'re fully bought into the team\'s new direction.', 'yellow', 1, 2, ['meaning', 'progress', 'connection', 'growth']),
    createEmotion('eager', 'Eager', 'Ready and wanting to do or have something.', 'You can\'t wait for the kickoff meeting to begin.', 'yellow', 1, 3, ['progress', 'growth', 'competence', 'hope']),
    createEmotion('motivated', 'Motivated', 'Feeling driven to take action toward a goal.', 'After a great conversation, you\'re ready to tackle anything.', 'yellow', 1, 4, ['progress', 'meaning', 'competence', 'autonomy']),
  ],
  // Row 2 (center row - contains mildest at position [2][2])
  [
    createEmotion('pumped', 'Pumped', 'Energized and ready for action, full of momentum.', 'You just finished a workout and feel ready to conquer work.', 'yellow', 2, 0, ['progress', 'competence', 'confidence', 'control']),
    createEmotion('energized', 'Energized', 'Feeling vital and full of energy to apply.', 'The coffee kicked in and you\'re in the zone.', 'yellow', 2, 1, ['progress', 'competence', 'clarity', 'control']),
    createEmotion('lighthearted', 'Lighthearted', 'Cheerful and carefree, free from worry.', 'Work is going smoothly and you feel easy in your role.', 'yellow', 2, 2, ['rest', 'acceptance', 'connection', 'safety']),
    createEmotion('curious', 'Curious', 'Eager to learn or know more about something.', 'You want to dig deeper into how that system works.', 'yellow', 2, 3, ['growth', 'clarity', 'competence', 'meaning']),
    createEmotion('engaged', 'Engaged', 'Actively involved and invested in what you\'re doing.', 'You\'re fully absorbed in solving an interesting problem.', 'yellow', 2, 4, ['meaning', 'competence', 'progress', 'growth']),
  ],
  // Row 3
  [
    createEmotion('focused', 'Focused', 'Concentrating your attention and energy on a specific task.', 'You\'re in deep work mode, blocking out distractions.', 'yellow', 3, 0, ['clarity', 'progress', 'competence', 'control']),
    createEmotion('alert', 'Alert', 'Mentally awake, aware, and ready to respond.', 'You\'re paying close attention in an important meeting.', 'yellow', 3, 1, ['clarity', 'safety', 'competence', 'control']),
    createEmotion('intent', 'Intent', 'Purposefully determined, with clear direction.', 'You know exactly what you want from this conversation.', 'yellow', 3, 2, ['clarity', 'autonomy', 'progress', 'meaning']),
    createEmotion('inspired', 'Inspired', 'Filled with creative energy or elevated purpose.', 'A talk you attended sparked new ideas for your work.', 'yellow', 3, 3, ['meaning', 'growth', 'hope', 'progress']),
    createEmotion('driven', 'Driven', 'Strongly motivated by internal goals and ambition.', 'You\'re pushing hard because this goal matters to you.', 'yellow', 3, 4, ['progress', 'meaning', 'competence', 'autonomy']),
  ],
  // Row 4 (bottom - moderate intensity)
  [
    createEmotion('playful', 'Playful', 'Lighthearted and fun, not taking things too seriously.', 'You\'re joking around with teammates during a break.', 'yellow', 4, 0, ['connection', 'rest', 'acceptance', 'belonging']),
    createEmotion('amused', 'Amused', 'Finding something funny or entertaining.', 'A colleague\'s witty comment made you chuckle.', 'yellow', 4, 1, ['connection', 'rest', 'acceptance', 'belonging']),
    createEmotion('content', 'Content', 'Satisfied with how things are in this moment.', 'Work is good, life is good, no complaints right now.', 'yellow', 4, 2, ['acceptance', 'safety', 'rest', 'meaning']),
    createEmotion('interested', 'Interested', 'Curious and engaged, wanting to know more.', 'A new project caught your attention and you want to learn more.', 'yellow', 4, 3, ['growth', 'meaning', 'clarity', 'competence']),
    createEmotion('bright', 'Bright', 'Feeling optimistic and positive, radiating good energy.', 'You woke up feeling like today will be a good day.', 'yellow', 4, 4, ['hope', 'confidence', 'connection', 'progress']),
  ],
];

// ============================================================================
// LOW ENERGY PLEASANT (GREEN ZONE)
// ============================================================================
const greenEmotions: EmotionData[][] = [
  // Row 0 (top - pleasant and settled)
  [
    createEmotion('peaceful', 'Peaceful', 'Free from disturbance, experiencing tranquility.', 'You\'re working from home in complete silence.', 'green', 0, 0, ['rest', 'safety', 'acceptance', 'boundaries']),
    createEmotion('serene', 'Serene', 'Calm, untroubled, and almost perfectly at ease.', 'After yoga, your mind is still and clear.', 'green', 0, 1, ['rest', 'safety', 'clarity', 'acceptance']),
    createEmotion('contented', 'Contented', 'Quietly satisfied, needing nothing more.', 'Life feels manageable and pretty good right now.', 'green', 0, 2, ['acceptance', 'safety', 'rest', 'meaning']),
    createEmotion('calm', 'Calm', 'Free from agitation, emotionally steady.', 'Even with a full plate, you feel in control.', 'green', 0, 3, ['safety', 'control', 'rest', 'clarity']),
    createEmotion('stable', 'Stable', 'Feeling steady and not at risk of emotional shifts.', 'Your routine is working and keeping you grounded.', 'green', 0, 4, ['safety', 'certainty', 'structure', 'control']),
  ],
  // Row 1
  [
    createEmotion('relaxed', 'Relaxed', 'Free from tension, at ease in body and mind.', 'You\'re taking a slow morning before a light day.', 'green', 1, 0, ['rest', 'safety', 'boundaries', 'control']),
    createEmotion('settled', 'Settled', 'Feeling established and not in flux.', 'You\'ve found your rhythm in the new role.', 'green', 1, 1, ['certainty', 'safety', 'structure', 'belonging']),
    createEmotion('balanced', 'Balanced', 'In equilibrium between different aspects of life.', 'Work and personal time feel manageable this week.', 'green', 1, 2, ['structure', 'rest', 'boundaries', 'control']),
    createEmotion('at-ease', 'At Ease', 'Comfortable and without worry in the moment.', 'You\'re among trusted colleagues with no pressure.', 'green', 1, 3, ['safety', 'connection', 'belonging', 'acceptance']),
    createEmotion('steady', 'Steady', 'Consistent and reliable in your emotional state.', 'Nothing is rocking your boat today.', 'green', 1, 4, ['certainty', 'control', 'safety', 'structure']),
  ],
  // Row 2 (center row - contains mildest at position [2][2])
  [
    createEmotion('hopeful', 'Hopeful', 'Believing that positive things can and will happen.', 'Despite setbacks, you believe the right opportunity is coming.', 'green', 2, 0, ['hope', 'meaning', 'progress', 'support']),
    createEmotion('neutral', 'Neutral', 'Neither particularly positive nor negative—simply present.', 'You\'re here, doing your thing, no strong feelings either way.', 'green', 2, 1, ['acceptance', 'rest', 'clarity', 'safety']),
    createEmotion('present', 'Present', 'Fully in the current moment, not lost in past or future.', 'You\'re listening attentively without your mind wandering.', 'green', 2, 2, ['clarity', 'rest', 'acceptance', 'safety']),
    createEmotion('grounded', 'Grounded', 'Connected to yourself and reality, not floating or scattered.', 'Your feet feel planted and you\'re ready for whatever comes.', 'green', 2, 3, ['safety', 'clarity', 'control', 'certainty']),
    createEmotion('clear', 'Clear', 'Mentally uncluttered, seeing things as they are.', 'After journaling, your thoughts are organized and sharp.', 'green', 2, 4, ['clarity', 'control', 'progress', 'competence']),
  ],
  // Row 3
  [
    createEmotion('grateful', 'Grateful', 'Feeling thankful for what you have or have received.', 'A colleague helped you out and you genuinely appreciate it.', 'green', 3, 0, ['connection', 'acceptance', 'meaning', 'belonging']),
    createEmotion('appreciative', 'Appreciative', 'Recognizing the value in people or experiences.', 'You pause to acknowledge how far you\'ve come.', 'green', 3, 1, ['meaning', 'connection', 'acceptance', 'hope']),
    createEmotion('connected', 'Connected', 'Feeling linked to others in a meaningful way.', 'A good chat with a friend left you feeling supported.', 'green', 3, 2, ['connection', 'belonging', 'support', 'acceptance']),
    createEmotion('friendly', 'Friendly', 'Warm and open toward others, inviting connection.', 'You\'re in a mood to chat and meet new people.', 'green', 3, 3, ['connection', 'belonging', 'acceptance', 'support']),
    createEmotion('warm', 'Warm', 'Feeling gentle affection and care toward others.', 'You feel fondly toward your team after a good week.', 'green', 3, 4, ['connection', 'belonging', 'acceptance', 'support']),
  ],
  // Row 4 (bottom - pleasant and supported)
  [
    createEmotion('secure', 'Secure', 'Feeling safe and protected from threats.', 'Your job feels stable and you\'re not worried about the future.', 'green', 4, 0, ['safety', 'certainty', 'support', 'structure']),
    createEmotion('satisfied', 'Satisfied', 'Pleased because your needs or expectations have been met.', 'You finished a task exactly as you wanted it done.', 'green', 4, 1, ['progress', 'competence', 'acceptance', 'meaning']),
    createEmotion('comfortable', 'Comfortable', 'At ease, without physical or emotional discomfort.', 'You\'re in familiar surroundings doing work you know well.', 'green', 4, 2, ['safety', 'rest', 'certainty', 'boundaries']),
    createEmotion('fulfilled', 'Fulfilled', 'Feeling complete, as if you\'re living your purpose.', 'Your work aligns with your values and that feels right.', 'green', 4, 3, ['meaning', 'progress', 'competence', 'growth']),
    createEmotion('supported', 'Supported', 'Feeling backed up by others who have your interests at heart.', 'Your manager just advocated for you in a tough situation.', 'green', 4, 4, ['support', 'connection', 'belonging', 'safety']),
  ],
];

// ============================================================================
// QUADRANT DEFINITIONS
// ============================================================================
export const emotionQuadrants: EmotionQuadrant[] = [
  {
    zone: 'red',
    title: 'High Energy Unpleasant',
    subtitle: 'Activated and uncomfortable',
    emotions: redEmotions,
  },
  {
    zone: 'blue',
    title: 'Low Energy Unpleasant',
    subtitle: 'Low and uncomfortable',
    emotions: blueEmotions,
  },
  {
    zone: 'yellow',
    title: 'High Energy Pleasant',
    subtitle: 'Activated and comfortable',
    emotions: yellowEmotions,
  },
  {
    zone: 'green',
    title: 'Low Energy Pleasant',
    subtitle: 'Low and comfortable',
    emotions: greenEmotions,
  },
];

// Helper to get all emotions as a flat array
export function getAllEmotions(): EmotionData[] {
  return emotionQuadrants.flatMap((q) => q.emotions.flat());
}

// Helper to get emotion by ID
export function getEmotionById(id: string): EmotionData | undefined {
  return getAllEmotions().find((e) => e.id === id);
}

