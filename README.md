# Needs Navigator

A mobile-first app to help you explore your emotions, understand your needs, and discover supportive behaviors. Built with Expo for iOS and web.

## Features

- **Emotion Picker**: Select up to 3 emotions from color-coded zones
- **Needs Selection**: Get personalized need suggestions based on your emotions
- **Behaviors**: See both short-term relief behaviors and long-term supportive behaviors
- **Personalized Plan**: Get a micro-skill and micro-habit tailored to your needs
- **Session Logging**: Reflect and save your sessions locally
- **History**: Review past sessions and track your journey

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (optional, npx works fine)
- iOS Simulator (for iOS testing) or Xcode
- Modern web browser (for web testing)

### Installation

```bash
# Clone or navigate to the project
cd needs-navigator

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the App

After starting the dev server:

- **Web**: Press `w` or visit the URL shown in terminal
- **iOS Simulator**: Press `i` (requires Xcode on macOS)
- **Android Emulator**: Press `a` (requires Android Studio)
- **Physical Device**: Scan the QR code with Expo Go app

## Project Structure

```
needs-navigator/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout with theming
│   ├── index.tsx           # Home screen
│   ├── emotions.tsx        # Step 1: Emotion picker
│   ├── needs.tsx           # Step 2: Needs selection
│   ├── behaviors.tsx       # Step 3: Behaviors view
│   ├── plan.tsx            # Step 4: Personalized plan
│   ├── log.tsx             # Step 5: Reflection & save
│   ├── history.tsx         # Session history list
│   └── session/
│       └── [id].tsx        # Session detail view
├── src/
│   ├── components/         # Reusable UI components
│   ├── data/               # Local JSON content files
│   │   ├── emotions.json
│   │   ├── needs.json
│   │   ├── behaviors.json
│   │   ├── skills.json
│   │   └── habits.json
│   ├── store/              # Zustand state management
│   │   └── useAppStore.ts
│   ├── theme/              # React Native Paper theming
│   │   └── index.ts
│   ├── types/              # TypeScript types & Zod schemas
│   │   └── index.ts
│   └── utils/              # Recommendation algorithms
│       └── recommendations.ts
├── __tests__/              # Jest unit tests
└── assets/                 # Images and icons
```

## Content Editing Guide

All content is stored in local JSON files in `src/data/`. Here's how to add or modify content:

### Adding an Emotion

Edit `src/data/emotions.json`:

```json
{
  "id": "unique-emotion-id",
  "label": "Emotion Label",
  "colorZone": "red" | "blue" | "yellow" | "green",
  "description": "Optional description shown as accessibility hint",
  "linkedNeedIds": ["need-id-1", "need-id-2"]
}
```

**Color Zones:**
- `red`: High energy unpleasant (anxious, angry, frustrated)
- `blue`: Low energy unpleasant (sad, lonely, hopeless)
- `yellow`: High energy pleasant (excited, nervous, restless)
- `green`: Low energy pleasant (calm, confident, grateful)

### Adding a Need

Edit `src/data/needs.json`:

```json
{
  "id": "unique-need-id",
  "label": "Need Label",
  "description": "What this need means",
  "category": "Security" | "Connection" | "Autonomy" | "Growth" | "Meaning" | "Wellbeing",
  "tags": ["interview-anxiety", "rejection-resilience", "procrastination"]
}
```

### Adding a Behavior

Edit `src/data/behaviors.json`:

```json
{
  "id": "unique-behavior-id",
  "label": "Behavior Label",
  "type": "shortTerm" | "longTerm",
  "description": "What this behavior looks like",
  "needIds": ["need-id-1", "need-id-2"],
  "commonContexts": ["interview-anxiety", "conflict"]
}
```

**Behavior Types:**
- `shortTerm`: Short-term relief behaviors (often reactive, can backfire)
- `longTerm`: Long-term supportive behaviors (skill-based, more sustainable)

### Adding a Skill

Edit `src/data/skills.json`:

```json
{
  "id": "unique-skill-id",
  "label": "Skill Name",
  "description": "Step-by-step instructions",
  "needIds": ["need-id-1", "need-id-2"],
  "tags": ["interview-anxiety", "confidence"],
  "durationMinutes": 5
}
```

### Adding a Habit

Edit `src/data/habits.json`:

```json
{
  "id": "unique-habit-id",
  "label": "Habit Name",
  "description": "What to do and when",
  "needIds": ["need-id-1", "need-id-2"],
  "tags": ["structure", "follow-through"],
  "frequency": "daily" | "weekly" | "monthly" | "as-needed"
}
```

### Job Readiness Tags

The following tags are used to connect content to job readiness contexts:
- `interview-anxiety`
- `rejection-resilience`
- `procrastination`
- `follow-through`
- `conflict`
- `boundaries`
- `confidence`
- `clarity`
- `support`
- `structure`

## Available Scripts

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on web
npm run web

# Run on Android
npm run android

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Fix lint issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check

# Type check
npm run typecheck
```

## Technology Stack

- **Framework**: Expo SDK 54
- **Navigation**: Expo Router
- **State Management**: Zustand
- **Persistence**: AsyncStorage
- **Validation**: Zod
- **UI Components**: React Native Paper
- **Language**: TypeScript
- **Testing**: Jest
- **Linting**: ESLint + Prettier

## Recommendation Algorithm

The app uses a simple but effective recommendation algorithm:

1. **Needs Suggestions**: Union of needs linked to selected emotions, ranked by frequency of links across all selected emotions

2. **Behavior Matching**: Behaviors are filtered by matching any selected need, then sorted by number of matching needs

3. **Skill/Habit Selection**: Scored by overlap between item's needIds and the combination of selected needs + chosen behavior's needs. Ties are broken alphabetically by ID for consistency

## Accessibility

- All interactive elements have accessibility labels and hints
- Color zones have both color and text labels
- Chip components announce selection state
- Progress indicator provides screen reader context
- Keyboard navigation works on web

## License

Private project - not for distribution.

