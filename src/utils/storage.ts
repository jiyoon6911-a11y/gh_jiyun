import { SHOP_ITEMS } from '../data/plannerData';
import { PlannerTypeId, RoomSlotId, UserProgress } from '../types/planner';

const STORAGE_KEY = 'my_idea_room_progress_v2';

export const DEFAULT_PROGRESS: UserProgress = {
  plannerType: null,
  quizAnswers: {},
  manifesto: '',
  xp: 0,
  coins: 80,
  completedQuestIds: [],
  questNotes: {},
  ownedItemIds: ['planner_binder'],
  placedItems: {
    'desk-center': 'planner_binder',
  },
  soundEnabled: true,
  lastUpdated: new Date().toISOString(),
};

function normalizePlannerType(rawType: unknown): PlannerTypeId | null {
  if (rawType === 'stage') return 'festival';
  if (
    rawType === 'festival' ||
    rawType === 'local' ||
    rawType === 'digital' ||
    rawType === 'archive'
  ) {
    return rawType;
  }
  return null;
}

const VALID_ITEM_IDS = new Set(SHOP_ITEMS.map((i) => i.id));

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;

    const validOwned = Array.isArray(parsed.ownedItemIds)
      ? parsed.ownedItemIds.filter((id) => VALID_ITEM_IDS.has(id))
      : [];
    const ownedItemIds = Array.from(new Set(['planner_binder', ...validOwned]));

    const rawPlaced = parsed.placedItems || {};
    const validPlaced: Partial<Record<RoomSlotId, string>> = {};
    (Object.keys(rawPlaced) as RoomSlotId[]).forEach((slot) => {
      const id = rawPlaced[slot];
      if (id && VALID_ITEM_IDS.has(id)) {
        validPlaced[slot] = id;
      }
    });

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      plannerType: normalizePlannerType(parsed.plannerType),
      manifesto: typeof parsed.manifesto === 'string' ? parsed.manifesto : '',
      ownedItemIds,
      placedItems:
        Object.keys(validPlaced).length > 0 ? validPlaced : DEFAULT_PROGRESS.placedItems,
      completedQuestIds: Array.isArray(parsed.completedQuestIds)
        ? parsed.completedQuestIds
        : [],
      questNotes: parsed.questNotes || {},
      quizAnswers: parsed.quizAnswers || {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...progress,
        lastUpdated: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return {
    ...DEFAULT_PROGRESS,
    lastUpdated: new Date().toISOString(),
  };
}
