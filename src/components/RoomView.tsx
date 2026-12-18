import React, { useState } from 'react';
import {
  Check,
  Coins,
  Compass,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  LEVELS,
  PLANNER_PROFILES,
  QUESTS,
  ROOM_SLOTS,
  SHOP_ITEMS,
  getLevelInfo,
} from '../data/plannerData';
import { QuestItem, RoomSlotId, ShopItem, UserProgress } from '../types/planner';
import { PixelItemSprite } from './PixelArtItems';
import { PixelRoomCanvas } from './PixelRoomCanvas';

interface RoomViewProps {
  progress: UserProgress;
  onCompleteQuest: (quest: QuestItem, noteText: string) => void;
  onBuyItem: (itemId: string, price: number) => void;
  onPlaceItem: (slotId: RoomSlotId, itemId: string) => void;
  onAutoPlaceItem: (itemId: string) => void;
  onRemoveFromSlot: (slotId: RoomSlotId) => void;
  onToggleSound: () => void;
  onResetAll: () => void;
  onGoToQuiz: () => void;
}

const ZONE_LABELS = {
  wall: '벽면',
  desk: '책상',
  floor: '바닥',
} as const;

export const RoomView: React.FC<RoomViewProps> = ({
  progress,
  onCompleteQuest,
  onBuyItem,
  onPlaceItem,
  onAutoPlaceItem,
  onRemoveFromSlot,
  onToggleSound,
  onResetAll,
  onGoToQuiz,
}) => {
  const [rightTab, setRightTab] = useState<'quests' | 'shop'>('quests');
  const [showAllTracksInShop, setShowAllTracksInShop] = useState(false);
  const [expandedQuestId, setExpandedQuestId] = useState<string | null>('common_manifesto');
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>(() => ({
    ...progress.questNotes,
    common_manifesto: progress.manifesto || progress.questNotes.common_manifesto || '',
  }));
  const [scenarioFeedback, setScenarioFeedback] = useState<{
    choiceId: string;
    isCorrect: boolean;
    message: string;
  } | null>(null);
  const [placingItemId, setPlacingItemId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<RoomSlotId | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const levelInfo = getLevelInfo(progress.xp);
  const currentProfile = progress.plannerType
    ? PLANNER_PROFILES[progress.plannerType]
    : null;

  const nextThreshold = levelInfo.nextXp ?? levelInfo.minXp;
  const xpProgressPercent =
    levelInfo.nextXp === null
      ? 100
      : Math.min(
          100,
          Math.round(
            ((progress.xp - levelInfo.minXp) / (nextThreshold - levelInfo.minXp)) * 100
          )
        );

  const activeTrack = progress.plannerType ?? 'festival';
  const activeQuests = QUESTS.filter(
    (q) => q.category === '공통' || q.category === activeTrack
  );
  const completedInActiveCount = activeQuests.filter((q) =>
    progress.completedQuestIds.includes(q.id)
  ).length;

  const commonItems = SHOP_ITEMS.filter((item) => item.group === 'common');
  const myTrackItems = SHOP_ITEMS.filter((item) => item.group === activeTrack);
  const otherTrackItems = SHOP_ITEMS.filter(
    (item) => item.group !== 'common' && item.group !== activeTrack
  );

  const findSlotForItem = (itemId: string): RoomSlotId | undefined => {
    const entry = Object.entries(progress.placedItems).find(([, val]) => val === itemId);
    return entry ? (entry[0] as RoomSlotId) : undefined;
  };

  const handleSlotClick = (slotId: RoomSlotId) => {
    if (placingItemId) {
      const targetItem = SHOP_ITEMS.find((i) => i.id === placingItemId);
      const slotMeta = ROOM_SLOTS.find((s) => s.id === slotId);
      if (targetItem && slotMeta && targetItem.zone === slotMeta.zone) {
        onPlaceItem(slotId, placingItemId);
        setPlacingItemId(null);
        setSelectedSlotId(slotId);
      }
      return;
    }

    if (progress.placedItems[slotId]) {
      setSelectedSlotId((prev) => (prev === slotId ? null : slotId));
    } else {
      setSelectedSlotId(null);
    }
  };

  const handleStartMoveFromSlot = (_slotId: RoomSlotId, itemId: string) => {
    setSelectedSlotId(null);
    setPlacingItemId(itemId);
  };

  const handleScenarioPick = (
    quest: QuestItem,
    choiceId: string,
    isCorrect: boolean,
    feedback: string
  ) => {
    setScenarioFeedback({ choiceId, isCorrect, message: feedback });
    if (isCorrect && !progress.completedQuestIds.includes(quest.id)) {
      onCompleteQuest(quest, '돌발상황 퀴즈 정답 완료');
    }
  };

  const renderShopItemRow = (item: ShopItem) => {
    const isOwned = progress.ownedItemIds.includes(item.id);
    const placedSlot = findSlotForItem(item.id);
    const canAfford = progress.coins >= item.price;
    const isPlacingThis = placingItemId === item.id;

    return (
      <div
        key={item.id}
        className={`rounded-[18px] border p-3 flex items-center justify-between gap-3 transition-colors ${
          isPlacingThis
            ? 'bg-[#E8F4FE] border-[#4DABF7]'
            : isOwned
              ? 'bg-[#FAF8F2] border-[#EAE2D3]'
              : 'bg-white border-[#EAE2D3]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-[14px] bg-white border border-[#EAE2D3] flex items-center justify-center shrink-0">
            <PixelItemSprite itemId={item.id} size={42} />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] text-[#786D65]">
              {ZONE_LABELS[item.zone]} 배치
              {placedSlot && ' · 방에 놓여있음'}
            </div>
            <div className="text-sm font-bold text-[#3B322C] truncate">
              {item.name}
            </div>
            <p className="text-xs text-[#786D65] line-clamp-1">{item.description}</p>
          </div>
        </div>

        <div className="shrink-0">
          {!isOwned ? (
            <button
              type="button"
              disabled={!canAfford}
              onClick={() => onBuyItem(item.id, item.price)}
              className="cozy-btn px-3 py-1.5 bg-[#FFD93D] hover:bg-[#F7CE28] disabled:bg-[#F0ECE1] disabled:text-[#A3988F] text-xs font-bold text-[#3B322C] shadow-[0_3px_0_#E0B81D] disabled:shadow-none cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0 tabular-nums"
            >
              {item.price} C
            </button>
          ) : placedSlot ? (
            <button
              type="button"
              onClick={() => setPlacingItemId(item.id)}
              className="cozy-btn cozy-btn-cream px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              위치 변경
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPlacingItemId(item.id)}
              className="cozy-btn cozy-btn-blue px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              방에 놓기
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Workspace Status Bar */}
      <section className="cozy-card p-4 sm:px-6 sm:py-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Level & XP Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
            <div className="flex items-center gap-3 shrink-0">
              <div className="rounded-full bg-[#6BCB77] px-3.5 py-1.5 font-cozy text-xs sm:text-sm text-white shadow-[0_3px_0_#4FB05B] whitespace-nowrap">
                {levelInfo.badgeText}
              </div>
              <div className="text-xs text-[#786D65]">
                {currentProfile ? (
                  <span>
                    유형: <strong className="text-[#3B322C]">{currentProfile.name}</strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="inline-flex items-center gap-1 text-[#3391DE] font-semibold underline underline-offset-4 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>성향 테스트로 내 방 테마 정하기</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 max-w-md space-y-1">
              <div className="flex items-center justify-between text-xs text-[#786D65] tabular-nums">
                <span>
                  {levelInfo.nextXp !== null
                    ? `다음 레벨 (${LEVELS[levelInfo.level]?.badgeText})까지`
                    : '최고 레벨 달성'}
                </span>
                <span className="font-bold text-[#3B322C]">
                  {levelInfo.nextXp !== null
                    ? `${progress.xp} / ${levelInfo.nextXp} XP`
                    : `${progress.xp} XP`}
                </span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-[#F3EFE4] border border-[#EAE2D3] overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-[#6BCB77] transition-all duration-300"
                  style={{ width: `${xpProgressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Coins, Audio Toggle & Reset Progress */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 shrink-0">
            <div className="rounded-full bg-[#FFF7D6] border border-[#F5DC70] px-3.5 py-1.5 flex items-center gap-1.5 tabular-nums">
              <Coins className="w-4 h-4 text-[#D6A100]" />
              <span className="font-cozy text-sm text-[#3B322C]">
                {progress.coins} C
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={progress.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              title={progress.soundEnabled ? '효과음 켜짐' : '효과음 꺼짐'}
              className="cozy-btn cozy-btn-cream p-2 cursor-pointer shrink-0"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#3B322C]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#786D65]" />
              )}
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="cozy-btn cozy-btn-cream inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#786D65] hover:text-[#3B322C] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>진행도 초기화</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                  className="cozy-btn px-3 py-1.5 bg-[#FF8A80] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  초기화 확인
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cozy-btn cozy-btn-cream px-3 py-1.5 text-xs cursor-pointer whitespace-nowrap shrink-0"
                >
                  취소
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main 2-Zone Cozy Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Center: 2.5D Cozy Room */}
        <div className="lg:col-span-7 space-y-4">
          <PixelRoomCanvas
            plannerType={progress.plannerType}
            level={levelInfo.level}
            manifesto={progress.manifesto}
            placedItems={progress.placedItems}
            placingItemId={placingItemId}
            selectedSlotId={selectedSlotId}
            onSlotClick={handleSlotClick}
            onCancelPlacing={() => setPlacingItemId(null)}
            onAutoPlace={(itemId) => {
              onAutoPlaceItem(itemId);
              setPlacingItemId(null);
            }}
            onRemoveFromSlot={(slotId) => {
              onRemoveFromSlot(slotId);
              setSelectedSlotId(null);
            }}
            onStartMoveFromSlot={handleStartMoveFromSlot}
          />
        </div>

        {/* Right: Quests & Competency Shop / Inventory */}
        <div className="lg:col-span-5 cozy-card p-5">
          {/* Segmented Control */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#FAF8F2] rounded-[20px] border border-[#EAE2D3] mb-4">
            <button
              type="button"
              onClick={() => setRightTab('quests')}
              className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[15px] text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                rightTab === 'quests'
                  ? 'bg-[#6BCB77] text-white shadow-[0_3px_0_#4FB05B]'
                  : 'text-[#786D65] hover:text-[#3B322C]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>퀘스트 ({completedInActiveCount}/{activeQuests.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setRightTab('shop')}
              className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[15px] text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                rightTab === 'shop'
                  ? 'bg-[#4DABF7] text-white shadow-[0_3px_0_#3391DE]'
                  : 'text-[#786D65] hover:text-[#3B322C]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>역량 상점 ({progress.ownedItemIds.length}/{SHOP_ITEMS.length})</span>
            </button>
          </div>

          {rightTab === 'quests' ? (
            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {!progress.plannerType && (
                <div className="rounded-[18px] bg-[#E8F4FE] border border-[#BBDDFB] px-4 py-3 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#3B322C]">
                    어떤 분야의 기획자가 내게 맞을지 궁금하다면 성향 테스트로 맞춤 퀘스트를 열어보세요.
                  </span>
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="font-bold text-[#3391DE] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    테스트 하기
                  </button>
                </div>
              )}

              {activeQuests.map((quest) => {
                const isCompleted = progress.completedQuestIds.includes(quest.id);
                const isExpanded = expandedQuestId === quest.id;
                const noteValue =
                  draftNotes[quest.id] ??
                  (quest.kind === 'manifesto'
                    ? progress.manifesto
                    : progress.questNotes[quest.id]) ??
                  '';

                return (
                  <div
                    key={quest.id}
                    className={`rounded-[20px] border p-4 transition-colors ${
                      isCompleted
                        ? 'bg-[#F2FBF3] border-[#CBEBD0]'
                        : 'bg-[#FAF8F2] border-[#EAE2D3]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedQuestId((prev) => (prev === quest.id ? null : quest.id))
                      }
                      className="w-full text-left cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="text-[11px] font-medium text-[#786D65]">
                            {quest.category === '공통'
                              ? '공통 필수'
                              : `${PLANNER_PROFILES[quest.category].shortName} 맞춤`}
                            <span aria-hidden="true"> · </span>
                            <span className="tabular-nums font-semibold text-[#49A554]">
                              +{quest.xpReward} XP · +{quest.coinReward} C
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base text-[#3B322C] leading-snug">
                            {quest.title}
                          </h3>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                            isCompleted
                              ? 'bg-[#6BCB77] text-white'
                              : 'bg-white text-[#786D65] border border-[#EAE2D3]'
                          }`}
                        >
                          {isCompleted ? '완료' : '도전'}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-[#EAE2D3] space-y-3">
                        <p className="text-xs text-[#786D65] leading-relaxed">
                          {quest.description}
                        </p>

                        {quest.kind === 'scenario' && quest.scenarioChoices ? (
                          <div className="space-y-2.5">
                            <div className="rounded-[16px] bg-white border border-[#EAE2D3] p-3.5 text-xs font-medium text-[#3B322C] leading-relaxed">
                              {quest.scenarioQuestion}
                            </div>

                            <div className="space-y-2">
                              {quest.scenarioChoices.map((choice) => {
                                const isPicked = scenarioFeedback?.choiceId === choice.id;
                                return (
                                  <button
                                    key={choice.id}
                                    type="button"
                                    onClick={() =>
                                      handleScenarioPick(
                                        quest,
                                        choice.id,
                                        choice.isCorrect,
                                        choice.feedback
                                      )
                                    }
                                    className={`w-full text-left rounded-[14px] border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                                      isPicked
                                        ? choice.isCorrect
                                          ? 'bg-[#E9F8EB] border-[#6BCB77] font-bold text-[#3B322C]'
                                          : 'bg-[#FFF0EE] border-[#FF9E94] text-[#3B322C]'
                                        : isCompleted && choice.isCorrect
                                          ? 'bg-[#E9F8EB] border-[#6BCB77] font-bold text-[#3B322C]'
                                          : 'bg-white border-[#EAE2D3] hover:bg-[#F3FAFF] text-[#3B322C]'
                                    }`}
                                  >
                                    {choice.label}
                                  </button>
                                );
                              })}
                            </div>

                            {(scenarioFeedback || isCompleted) && (
                              <div className="rounded-[14px] bg-white border border-[#EAE2D3] px-3.5 py-2.5 text-xs text-[#3B322C]">
                                {scenarioFeedback
                                  ? scenarioFeedback.message
                                  : '정답을 맞혀 현장 돌발상황 퀴즈를 완료했습니다.'}
                              </div>
                            )}
                          </div>
                        ) : (
                          <>
                            <div className="rounded-[14px] bg-[#FFF9E2] border border-[#F5E4A4] px-3 py-2 text-[11px] text-[#3B322C]">
                              <strong className="mr-1">기획 팁:</strong> {quest.tip}
                            </div>

                            <div>
                              <label
                                htmlFor={`memo-${quest.id}`}
                                className="block text-[11px] font-bold text-[#3B322C] mb-1"
                              >
                                {quest.kind === 'manifesto'
                                  ? '나의 한 줄 기획 선언문 입력'
                                  : '나의 실무 메모 작성'}
                              </label>
                              <textarea
                                id={`memo-${quest.id}`}
                                rows={2}
                                value={noteValue}
                                onChange={(e) =>
                                  setDraftNotes((prev) => ({
                                    ...prev,
                                    [quest.id]: e.target.value,
                                  }))
                                }
                                placeholder={quest.promptPlaceholder}
                                className="w-full rounded-[14px] border border-[#DFD5C3] bg-white p-3 text-xs text-[#3B322C] focus:outline-none focus:border-[#4DABF7]"
                              />
                            </div>

                            <div className="flex items-center justify-end gap-2">
                              {isCompleted ? (
                                <button
                                  type="button"
                                  onClick={() => onCompleteQuest(quest, noteValue)}
                                  className="cozy-btn cozy-btn-cream inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>
                                    {quest.kind === 'manifesto' ? '선언문 수정 저장' : '메모 수정 저장'}
                                  </span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={
                                    quest.kind === 'manifesto' && noteValue.trim().length === 0
                                  }
                                  onClick={() => onCompleteQuest(quest, noteValue)}
                                  className="cozy-btn cozy-btn-green inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>
                                    {quest.kind === 'manifesto'
                                      ? '선언문 걸고 보상 받기'
                                      : '퀘스트 완료하고 보상 받기'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-5 max-h-[620px] overflow-y-auto pr-1">
              {/* Group 1: Common Essential Items */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm text-[#3B322C]">공통 필수 아이템</h3>
                  <span className="text-[11px] text-[#786D65]">모든 기획자의 기본 역량</span>
                </div>
                <div className="space-y-2">
                  {commonItems.map(renderShopItemRow)}
                </div>
              </div>

              {/* Group 2: My Track Custom Items */}
              <div className="space-y-2.5 pt-2 border-t border-[#EAE2D3]">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm text-[#3B322C]">
                    {currentProfile
                      ? `내 유형 맞춤 아이템 · ${currentProfile.shortName}`
                      : '맞춤 아이템 (공연·페스티벌 미리보기)'}
                  </h3>
                  {!currentProfile && (
                    <button
                      type="button"
                      onClick={onGoToQuiz}
                      className="text-[11px] font-bold text-[#3391DE] underline cursor-pointer"
                    >
                      유형 진단하기
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {myTrackItems.map(renderShopItemRow)}
                </div>
              </div>

              {/* Optional: Browse Other Track Competency Items */}
              <div className="pt-2 border-t border-[#EAE2D3]">
                <button
                  type="button"
                  onClick={() => setShowAllTracksInShop((prev) => !prev)}
                  className="w-full py-2 text-xs font-semibold text-[#786D65] hover:text-[#3B322C] cursor-pointer"
                >
                  {showAllTracksInShop
                    ? '다른 트랙 역량 아이템 접기'
                    : `다른 트랙 역량 아이템도 둘러보기 (${otherTrackItems.length}개)`}
                </button>
                {showAllTracksInShop && (
                  <div className="space-y-2 mt-2">
                    {otherTrackItems.map(renderShopItemRow)}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
