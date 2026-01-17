// src/data/needs.ts

export type NeedId =
  | "SAFETY_SECURITY"
  | "STABILITY_PREDICTABILITY"
  | "AUTONOMY_CHOICE"
  | "CONTROL_INFLUENCE"
  | "COMPETENCE_MASTERY"
  | "PURPOSE_MEANING"
  | "GROWTH_LEARNING"
  | "NOVELTY_STIMULATION"
  | "FUN_PLAY"
  | "REST_RECOVERY"
  | "COMFORT_EASE"
  | "SUPPORT_HELP"
  | "TRUST_RELIABILITY"
  | "RELATEDNESS_CONNECTION"
  | "BELONGING_INCLUSION"
  | "LOVE_AFFECTION"
  | "RESPECT_DIGNITY"
  | "RECOGNITION_VALUE"
  | "SELF_WORTH"
  | "FAIRNESS_JUSTICE"
  | "INTEGRITY_ALIGNMENT"
  | "CLOSURE_RESOLUTION"
  | "FREEDOM_SPACE";

export type Need = {
  id: NeedId;
  name: string;
  definition: string;
  metSigns: string[];
  unmetSigns: string[];
};

export const NEEDS: Need[] = [
  {
    id: "SAFETY_SECURITY",
    name: "Safety & security",
    definition: "Feeling protected from harm—physically, emotionally, or socially.",
    metSigns: ["I feel safe enough to focus.", "My body can relax.", "I'm not on high alert."],
    unmetSigns: ["I feel threatened or on edge.", "I'm scanning for danger.", "I'm bracing for something to go wrong."]
  },
  {
    id: "STABILITY_PREDICTABILITY",
    name: "Stability & predictability",
    definition: "Having steadiness, routine, and a sense of what to expect.",
    metSigns: ["Things feel steady.", "I can plan my next steps.", "My life feels manageable."],
    unmetSigns: ["Everything feels uncertain.", "I can't tell what's coming.", "I feel ungrounded."]
  },
  {
    id: "AUTONOMY_CHOICE",
    name: "Autonomy & choice",
    definition: "Having meaningful say in your decisions and direction.",
    metSigns: ["I'm choosing this.", "My voice matters.", "I can steer my life."],
    unmetSigns: ["I feel controlled.", "I feel boxed in.", "My choices feel taken away."]
  },
  {
    id: "CONTROL_INFLUENCE",
    name: "Control & influence",
    definition: "Being able to affect outcomes and handle what's in front of you.",
    metSigns: ["I can take action.", "I can handle this.", "I have a plan."],
    unmetSigns: ["I feel powerless.", "I can't keep up.", "Everything feels out of my hands."]
  },
  {
    id: "COMPETENCE_MASTERY",
    name: "Competence & mastery",
    definition: "Feeling capable, effective, and able to improve with effort.",
    metSigns: ["I'm making progress.", "I can do this.", "I'm learning and getting better."],
    unmetSigns: ["I feel stuck.", "I feel like I can't do it.", "I'm not meeting expectations."]
  },
  {
    id: "PURPOSE_MEANING",
    name: "Purpose & meaning",
    definition: "Feeling that what you're doing matters and connects to your values.",
    metSigns: ["This matters to me.", "I see the point.", "I'm moving toward something important."],
    unmetSigns: ["What's the point?", "I feel empty or directionless.", "Nothing feels meaningful."]
  },
  {
    id: "GROWTH_LEARNING",
    name: "Growth & learning",
    definition: "Exploring, developing, and expanding your skills or understanding.",
    metSigns: ["I'm curious.", "I'm discovering something new.", "I'm growing."],
    unmetSigns: ["I feel stagnant.", "I'm not challenged in a good way.", "I'm not learning or improving."]
  },
  {
    id: "NOVELTY_STIMULATION",
    name: "Novelty & stimulation",
    definition: "Having enough interest, variety, and mental engagement.",
    metSigns: ["I'm engaged.", "This feels fresh.", "I'm interested and awake to it."],
    unmetSigns: ["I'm bored.", "Everything feels repetitive.", "I feel under-stimulated."]
  },
  {
    id: "FUN_PLAY",
    name: "Fun & play",
    definition: "Lightness, humor, enjoyment, and moments of play.",
    metSigns: ["I'm laughing.", "I'm enjoying the moment.", "I feel light."],
    unmetSigns: ["Life feels heavy.", "I can't access joy.", "Nothing feels enjoyable."]
  },
  {
    id: "REST_RECOVERY",
    name: "Rest & recovery",
    definition: "Enough sleep, downtime, and recovery from stress or effort.",
    metSigns: ["I feel restored.", "My body has energy.", "I'm not running on fumes."],
    unmetSigns: ["I'm exhausted.", "I'm depleted.", "I can't recharge."]
  },
  {
    id: "COMFORT_EASE",
    name: "Comfort & ease",
    definition: "Physical or emotional ease—reduced tension, pain, or strain.",
    metSigns: ["I feel comfortable.", "My body feels okay.", "I'm not tense."],
    unmetSigns: ["I feel strained.", "I'm uncomfortable.", "I can't settle."]
  },
  {
    id: "SUPPORT_HELP",
    name: "Support & help",
    definition: "Not doing everything alone—practical help or emotional support.",
    metSigns: ["I have backup.", "Someone has my back.", "I'm not carrying this alone."],
    unmetSigns: ["I'm doing this alone.", "I need help and don't have it.", "I feel unsupported."]
  },
  {
    id: "TRUST_RELIABILITY",
    name: "Trust & reliability",
    definition: "Knowing people/situations are dependable and consistent.",
    metSigns: ["I can count on this.", "I feel safe to rely on others.", "Promises match actions."],
    unmetSigns: ["I don't know who/what to trust.", "I feel betrayed or unsure.", "Things feel unreliable."]
  },
  {
    id: "RELATEDNESS_CONNECTION",
    name: "Connection & closeness",
    definition: "Feeling emotionally close, seen, and connected to others.",
    metSigns: ["I feel connected.", "I feel seen.", "I feel close to someone."],
    unmetSigns: ["I feel lonely.", "I feel disconnected.", "I feel unseen."]
  },
  {
    id: "BELONGING_INCLUSION",
    name: "Belonging & inclusion",
    definition: "Feeling included and part of a group, community, or relationship.",
    metSigns: ["I'm included.", "I fit here.", "I'm part of this."],
    unmetSigns: ["I feel left out.", "I feel excluded.", "I don't belong here."]
  },
  {
    id: "LOVE_AFFECTION",
    name: "Love & affection",
    definition: "Experiencing warmth, care, and affection—giving or receiving.",
    metSigns: ["I feel cared for.", "I feel loved.", "There's warmth here."],
    unmetSigns: ["I feel unloved.", "I'm craving affection.", "I feel emotionally cold or distant."]
  },
  {
    id: "RESPECT_DIGNITY",
    name: "Respect & dignity",
    definition: "Being treated with basic respect; feeling honored rather than diminished.",
    metSigns: ["I feel respected.", "My boundaries are honored.", "I'm treated fairly and humanely."],
    unmetSigns: ["I feel disrespected.", "I feel shamed or talked down to.", "My boundaries are ignored."]
  },
  {
    id: "RECOGNITION_VALUE",
    name: "Recognition & being valued",
    definition: "Feeling noticed, appreciated, and that your contributions matter.",
    metSigns: ["I'm appreciated.", "What I do matters.", "I'm recognized."],
    unmetSigns: ["I feel invisible.", "No one notices my effort.", "I feel undervalued."]
  },
  {
    id: "SELF_WORTH",
    name: "Self-worth & confidence",
    definition: "Feeling worthy, capable, and fundamentally okay as you are.",
    metSigns: ["I feel good about myself.", "I trust my ability.", "I feel worthy."],
    unmetSigns: ["I feel inadequate.", "I feel ashamed.", "I don't feel good enough."]
  },
  {
    id: "FAIRNESS_JUSTICE",
    name: "Fairness & justice",
    definition: "Experiencing equity, accountability, and fair treatment.",
    metSigns: ["This feels fair.", "People are accountable.", "Rules apply evenly."],
    unmetSigns: ["This is unfair.", "Someone got away with it.", "I feel wronged."]
  },
  {
    id: "INTEGRITY_ALIGNMENT",
    name: "Integrity & values",
    definition: "Living in a way that matches your values; being able to make things right.",
    metSigns: ["I'm aligned with my values.", "I can stand by my choices.", "I'm being honest with myself."],
    unmetSigns: ["I feel guilty or conflicted.", "I don't like how I acted.", "I need to make amends."]
  },
  {
    id: "CLOSURE_RESOLUTION",
    name: "Closure & resolution",
    definition: "Having clarity, completion, or a settled outcome (even if imperfect).",
    metSigns: ["I have clarity.", "This feels resolved.", "I can move on."],
    unmetSigns: ["It feels unfinished.", "I need answers.", "I can't settle it in my mind."]
  },
  {
    id: "FREEDOM_SPACE",
    name: "Freedom & space",
    definition: "Room to breathe—physical or emotional space; not feeling trapped.",
    metSigns: ["I have room.", "I can breathe.", "I feel free enough to move."],
    unmetSigns: ["I feel trapped.", "I feel cornered.", "There's no room to move."]
  }
];

