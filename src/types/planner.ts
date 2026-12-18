export type PlannerTypeId = 'festival' | 'local' | 'digital' | 'archive';

export type TabId = 'landing' | 'quiz' | 'room' | 'guide';

export type PropZone = 'wall' | 'desk' | 'floor';

export type RoomSlotId =
  | 'wall-left'
  | 'wall-center'
  | 'wall-right'
  | 'desk-left'
  | 'desk-center'
  | 'desk-right'
  | 'floor-left'
  | 'floor-center'
  | 'floor-right';

export interface QuizOption {
  id: string;
  label: string;
  description: string;
  scores: Record<PlannerTypeId, number>;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  prompt: string;
  options: QuizOption[];
}

export interface PlannerTypeProfile {
  id: PlannerTypeId;
  name: string;
  shortName: string;
  tagline: string;
  summaryLines: [string, string, string];
  keywords: string[];
  tools: string[];
  recommendedStarterItemId: string;
  firstProjectIdea: string;
  roomTheme: {
    wallTop: string;
    wallBottom: string;
    trimColor: string;
    floorTop: string;
    floorBottom: string;
    rugColor: string;
    rugBorder: string;
    accentHex: string;
    windowSkyTop: string;
    windowSkyBottom: string;
    themeLabel: string;
  };
}

export type QuestKind = 'manifesto' | 'scenario' | 'memo';

export interface ScenarioChoice {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface QuestItem {
  id: string;
  title: string;
  category: '공통' | PlannerTypeId;
  kind: QuestKind;
  description: string;
  promptPlaceholder?: string;
  scenarioQuestion?: string;
  scenarioChoices?: ScenarioChoice[];
  xpReward: number;
  coinReward: number;
  tip: string;
}

export interface ShopItem {
  id: string;
  name: string;
  group: 'common' | PlannerTypeId;
  zone: PropZone;
  price: number;
  description: string;
  guideTip: string;
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  badgeText: string;
}

export interface UserProgress {
  plannerType: PlannerTypeId | null;
  quizAnswers: Record<string, string>;
  manifesto: string;
  xp: number;
  coins: number;
  completedQuestIds: string[];
  questNotes: Record<string, string>;
  ownedItemIds: string[];
  placedItems: Partial<Record<RoomSlotId, string>>;
  soundEnabled: boolean;
  lastUpdated: string;
}
