import { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';
import { GuideView } from './components/GuideView';
import { LandingView } from './components/LandingView';
import { PixelPlannerAvatar } from './components/PixelArtItems';
import { QuizView } from './components/QuizView';
import { RoomView } from './components/RoomView';
import {
  PLANNER_PROFILES,
  ROOM_SLOTS,
  SHOP_ITEMS,
  getLevelInfo,
} from './data/plannerData';
import {
  LevelInfo,
  PlannerTypeId,
  QuestItem,
  RoomSlotId,
  TabId,
  UserProgress,
} from './types/planner';
import {
  playClickSound,
  playCoinSound,
  playLevelUpSound,
  playPlaceSound,
} from './utils/sound';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';

const NAV_TABS: { id: TabId; label: string }[] = [
  { id: 'landing', label: 'HOME' },
  { id: 'quiz', label: 'TEST' },
  { id: 'room', label: 'ROOM' },
  { id: 'guide', label: 'DATA NOTE' },
];

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('landing');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [levelUpModal, setLevelUpModal] = useState<LevelInfo | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleNavigate = (tab: TabId) => {
    playClickSound(progress.soundEnabled);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteQuiz = (
    resultType: PlannerTypeId,
    answers: Record<string, string>
  ) => {
    playLevelUpSound(progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      plannerType: resultType,
      quizAnswers: answers,
    }));
    showToast(`${PLANNER_PROFILES[resultType].name}으로 진단되었습니다.`);
  };

  const handleCompleteQuest = (quest: QuestItem, noteText: string) => {
    const trimmed = noteText.trim();
    const alreadyDone = progress.completedQuestIds.includes(quest.id);
    const isManifesto = quest.kind === 'manifesto';

    if (alreadyDone) {
      playClickSound(progress.soundEnabled);
      setProgress((prev) => ({
        ...prev,
        manifesto: isManifesto ? trimmed : prev.manifesto,
        questNotes: {
          ...prev.questNotes,
          [quest.id]: trimmed,
        },
      }));
      showToast(isManifesto ? '한 줄 선언문이 수정되었습니다.' : '퀘스트 메모가 수정되었습니다.');
      return;
    }

    const prevLevel = getLevelInfo(progress.xp);
    const nextXp = progress.xp + quest.xpReward;
    const nextLevel = getLevelInfo(nextXp);

    setProgress((prev) => ({
      ...prev,
      xp: nextXp,
      coins: prev.coins + quest.coinReward,
      manifesto: isManifesto ? trimmed : prev.manifesto,
      completedQuestIds: [...prev.completedQuestIds, quest.id],
      questNotes: {
        ...prev.questNotes,
        [quest.id]: trimmed,
      },
    }));

    if (nextLevel.level > prevLevel.level) {
      playLevelUpSound(progress.soundEnabled);
      setLevelUpModal(nextLevel);
    } else {
      playCoinSound(progress.soundEnabled);
    }

    showToast(`퀘스트 완료: +${quest.xpReward} XP · +${quest.coinReward} C 획득`);
  };

  const handleBuyItem = (itemId: string, price: number) => {
    if (progress.ownedItemIds.includes(itemId) || progress.coins < price) return;
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    playCoinSound(progress.soundEnabled);

    setProgress((prev) => ({
      ...prev,
      coins: prev.coins - price,
      ownedItemIds: [...prev.ownedItemIds, itemId],
    }));

    showToast(`${item?.name ?? '아이템'}을(를) 획득했습니다. 방에 배치해 보세요.`);
  };

  const handlePlaceItem = (slotId: RoomSlotId, itemId: string) => {
    playPlaceSound(progress.soundEnabled);
    const item = SHOP_ITEMS.find((i) => i.id === itemId);

    setProgress((prev) => {
      const updatedPlaced = { ...prev.placedItems };
      (Object.keys(updatedPlaced) as RoomSlotId[]).forEach((key) => {
        if (updatedPlaced[key] === itemId) {
          delete updatedPlaced[key];
        }
      });
      updatedPlaced[slotId] = itemId;
      return {
        ...prev,
        placedItems: updatedPlaced,
      };
    });

    showToast(`${item?.name ?? '아이템'}을(를) 방에 배치했습니다.`);
  };

  const handleAutoPlaceItem = (itemId: string) => {
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const compatibleSlots = ROOM_SLOTS.filter((s) => s.zone === item.zone);
    const emptySlot = compatibleSlots.find((s) => !progress.placedItems[s.id]);
    const targetSlot = emptySlot || compatibleSlots[0];

    if (targetSlot) {
      handlePlaceItem(targetSlot.id, itemId);
    }
  };

  const handleRemoveFromSlot = (slotId: RoomSlotId) => {
    playClickSound(progress.soundEnabled);
    setProgress((prev) => {
      const updated = { ...prev.placedItems };
      delete updated[slotId];
      return {
        ...prev,
        placedItems: updated,
      };
    });
    showToast('아이템을 보관함으로 옮겼습니다.');
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      if (next) playClickSound(true);
      return {
        ...prev,
        soundEnabled: next,
      };
    });
  };

  const handleSelectTrackToRoom = (typeId: PlannerTypeId) => {
    playPlaceSound(progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      plannerType: typeId,
    }));
    showToast(`${PLANNER_PROFILES[typeId].name} 테마가 방에 적용되었습니다.`);
    setActiveTab('room');
  };

  const handleResetAll = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveTab('landing');
    showToast('모든 진행 기록이 초기화되었습니다.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] cozy-dots-bg text-[#3B322C]">
      {/* Strict 3-Zone Cozy Top Bar */}
      <header className="bg-white/95 border-b border-[#EAE2D3] shadow-[0_4px_16px_rgba(59,50,44,0.03)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => handleNavigate('landing')}
            className="font-cozy text-xl sm:text-2xl text-[#3B322C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            MY IDEA ROOM
          </button>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#786D65]"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-sm ${
                    active
                      ? 'text-[#3B322C] font-bold border-[#6BCB77]'
                      : 'border-transparent hover:text-[#3B322C] hover:border-[#4DABF7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNavigate(progress.plannerType ? 'room' : 'quiz')
              }
              className="cozy-btn cozy-btn-green px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {progress.plannerType ? '내 기획의 방' : '성향 테스트'}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden border-t border-[#EAE2D3] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto bg-[#FAF8F2]"
        >
          {NAV_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#6BCB77] text-white'
                    : 'text-[#786D65]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'landing' && (
          <LandingView
            progress={progress}
            onStartQuiz={() => handleNavigate('quiz')}
            onEnterRoom={() => handleNavigate('room')}
            onOpenGuide={() => handleNavigate('guide')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            currentType={progress.plannerType}
            savedAnswers={progress.quizAnswers}
            onCompleteQuiz={handleCompleteQuiz}
            onGoToRoom={() => handleNavigate('room')}
          />
        )}

        {activeTab === 'room' && (
          <RoomView
            progress={progress}
            onCompleteQuest={handleCompleteQuest}
            onBuyItem={handleBuyItem}
            onPlaceItem={handlePlaceItem}
            onAutoPlaceItem={handleAutoPlaceItem}
            onRemoveFromSlot={handleRemoveFromSlot}
            onToggleSound={handleToggleSound}
            onResetAll={handleResetAll}
            onGoToQuiz={() => handleNavigate('quiz')}
          />
        )}

        {activeTab === 'guide' && (
          <GuideView
            progress={progress}
            onSelectTrackToRoom={handleSelectTrackToRoom}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#EAE2D3] bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#786D65]">
          <span>MY IDEA ROOM · 초보 문화기획자 포지션 탐색 플랫폼</span>
          <span>진행 데이터는 현재 브라우저에 자동 저장됩니다</span>
        </div>
      </footer>

      {/* Cozy Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 cozy-card-sm px-4 py-3 flex items-center gap-3 max-w-sm border-[#6BCB77]"
        >
          <span className="text-xs sm:text-sm font-semibold text-[#3B322C]">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="알림 닫기"
            className="text-[#786D65] hover:text-[#3B322C] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Level-Up Celebration Modal */}
      {levelUpModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="levelup-title"
          className="fixed inset-0 z-50 bg-[#3B322C]/40 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="cozy-card max-w-sm w-full p-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD93D] mx-auto shadow-[0_4px_0_#E0B81D]">
              <Award className="w-6 h-6 text-[#3B322C]" />
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-[#49A554]">레벨 업 달성</div>
              <h2 id="levelup-title" className="text-2xl text-[#3B322C]">
                {levelUpModal.badgeText}
              </h2>
            </div>

            <div className="py-3 flex justify-center rounded-[20px] bg-[#F2FBF3] border border-[#D3EFD6]">
              <PixelPlannerAvatar
                plannerType={progress.plannerType}
                level={levelUpModal.level}
                size={84}
              />
            </div>

            <p className="text-sm text-[#786D65]">
              꾸준한 실무 퀘스트 완료로 한 단계 성장했어요! 모은 코인으로 나에게 필요한 역량 아이템을 더 모아보세요.
            </p>

            <button
              type="button"
              onClick={() => setLevelUpModal(null)}
              className="cozy-btn cozy-btn-blue w-full py-2.5 text-sm font-bold cursor-pointer"
            >
              계속 기획하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
