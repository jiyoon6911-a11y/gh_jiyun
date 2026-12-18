import React from 'react';
import { ArrowRight, BarChart3, Compass, LayoutGrid, Sparkles } from 'lucide-react';
import { PLANNER_PROFILES, getLevelInfo } from '../data/plannerData';
import { UserProgress } from '../types/planner';
import { PixelItemSprite, PixelPlannerAvatar } from './PixelArtItems';

interface LandingViewProps {
  progress: UserProgress;
  onStartQuiz: () => void;
  onEnterRoom: () => void;
  onOpenGuide: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  progress,
  onStartQuiz,
  onEnterRoom,
  onOpenGuide,
}) => {
  const hasType = progress.plannerType !== null;
  const profile = hasType ? PLANNER_PROFILES[progress.plannerType!] : null;
  const levelInfo = getLevelInfo(progress.xp);
  const placedCount = Object.values(progress.placedItems).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Main Hero Bento Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Hero Card */}
        <div className="lg:col-span-7 cozy-card p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#786D65]">
              <span>초보 문화기획자를 위한 포지션 탐색 &amp; 기획의 방</span>
              <span aria-hidden="true">·</span>
              <span>자동 저장 지원</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[40px] text-[#3B322C] leading-[1.25] text-balance">
              기획자는 되고 싶지만,
              <br />
              나는 어떤 분야와 어울릴까?
            </h1>

            <p className="text-[15px] sm:text-base text-[#786D65] max-w-xl leading-relaxed">
              문화기획에 관심은 있지만 공연, 로컬 공간, 디지털 콘텐츠, 아카이빙 중 어디가 내 자리일지 고민될 때가 많죠.
              5가지 질문으로 나와 잘 맞는 기획 트랙을 찾고, 실무 퀘스트를 풀며 필요한 역량 아이템으로 나만의 기획의 방을 채워보세요.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#EAE2D3] flex flex-wrap items-center gap-3">
            {hasType ? (
              <>
                <button
                  type="button"
                  onClick={onEnterRoom}
                  className="cozy-btn cozy-btn-green inline-flex items-center gap-2 px-6 py-3 font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>내 기획의 방 들어가기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="cozy-btn cozy-btn-cream inline-flex items-center gap-2 px-5 py-3 font-medium text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>성향 테스트 다시 하기</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="cozy-btn cozy-btn-green inline-flex items-center gap-2 px-6 py-3 font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>성향 테스트 시작하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onEnterRoom}
                  className="cozy-btn cozy-btn-blue inline-flex items-center gap-2 px-5 py-3 font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>내 기획의 방 둘러보기</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right Preview Cozy Card */}
        <div className="lg:col-span-5 cozy-card p-6 flex flex-col justify-between bg-[#F3FAFF]">
          <div className="flex items-center justify-between border-b border-[#DCEBF7] pb-3">
            <span className="font-cozy text-base text-[#3B322C]">
              {profile ? `내 작업실 · ${profile.name}` : '기획의 방 미리보기'}
            </span>
            <span className="text-xs font-semibold text-[#3391DE] tabular-nums">
              {levelInfo.badgeText}
            </span>
          </div>

          <div
            className="my-5 rounded-[24px] border border-[#E2D9C8] overflow-hidden shadow-[0_8px_22px_rgba(59,50,44,0.07)] relative"
            style={{
              background: profile
                ? `linear-gradient(180deg, ${profile.roomTheme.wallTop} 0%, ${profile.roomTheme.wallBottom} 100%)`
                : 'linear-gradient(180deg, #E9F8EB 0%, #D8F1DC 100%)',
            }}
          >
            {/* Cozy Speech Bubble */}
            <div className="pt-4 px-4 flex justify-center">
              <div className="bg-white/95 border border-[#EAE2D3] rounded-full px-3.5 py-1 text-[11px] font-semibold text-[#3B322C] shadow-[0_3px_10px_rgba(59,50,44,0.05)]">
                {profile
                  ? `“${profile.name} 트랙으로 성장 중!”`
                  : '“오늘은 어떤 기획을 해볼까?”'}
              </div>
            </div>

            <div className="flex items-end justify-around pt-2 pb-4 px-4">
              <div className="flex flex-col items-center">
                <PixelItemSprite itemId="planner_binder" size={48} />
              </div>
              <div className="animate-float-gentle flex flex-col items-center">
                <PixelPlannerAvatar
                  plannerType={progress.plannerType}
                  level={levelInfo.level}
                  size={102}
                />
              </div>
              <div className="flex flex-col items-center">
                <PixelItemSprite
                  itemId={profile ? profile.recommendedStarterItemId : 'mos_excel'}
                  size={48}
                />
              </div>
            </div>

            <div
              className="py-2.5 border-t border-[#E2D9C8] flex items-center justify-between px-4 text-xs font-medium text-[#786D65]"
              style={{
                backgroundColor: profile ? profile.roomTheme.floorTop : '#F3E1C4',
              }}
            >
              <span>배치 역량 {placedCount}개</span>
              <span className="tabular-nums font-bold text-[#3B322C]">
                보유 {progress.coins} C
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-[16px] bg-white border border-[#EAE2D3] p-3">
              <div className="text-[11px] text-[#786D65]">진단 유형</div>
              <div className="font-cozy text-sm text-[#3B322C] mt-0.5 truncate">
                {profile ? profile.shortName : '미진단'}
              </div>
            </div>
            <div className="rounded-[16px] bg-white border border-[#EAE2D3] p-3">
              <div className="text-[11px] text-[#786D65]">완료 퀘스트</div>
              <div className="font-cozy text-sm text-[#3B322C] mt-0.5 tabular-nums">
                {progress.completedQuestIds.length} / 5
              </div>
            </div>
            <div className="rounded-[16px] bg-white border border-[#EAE2D3] p-3">
              <div className="text-[11px] text-[#786D65]">누적 XP</div>
              <div className="font-cozy text-sm text-[#3B322C] mt-0.5 tabular-nums">
                {progress.xp} XP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento 3-Step Flow */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="cozy-card-sm p-5">
          <div className="flex items-center gap-2 text-[#3B322C] font-bold mb-2">
            <Compass className="w-4 h-4 text-[#49A554]" />
            <h2 className="text-base">01. 내 성향과 맞는 분야 찾기</h2>
          </div>
          <p className="text-sm text-[#786D65]">
            무대 현장, 동네 공간, 디지털 웹, 사람과 기록 중 내가 가장 가슴 뛰는 기획 방향을 먼저 진단해 봅니다.
          </p>
        </div>

        <div className="cozy-card-sm p-5">
          <div className="flex items-center gap-2 text-[#3B322C] font-bold mb-2">
            <Sparkles className="w-4 h-4 text-[#4DABF7]" />
            <h2 className="text-base">02. 작은 실무부터 경험하기</h2>
          </div>
          <p className="text-sm text-[#786D65]">
            한 줄 기획 선언문과 돌발상황 퀴즈, 선택한 분야의 실무 퀘스트를 풀며 기획자의 감각을 자연스럽게 익힙니다.
          </p>
        </div>

        <div className="cozy-card-sm p-5">
          <div className="flex items-center gap-2 text-[#3B322C] font-bold mb-2">
            <LayoutGrid className="w-4 h-4 text-[#49A554]" />
            <h2 className="text-base">03. 준비할 역량으로 방 채우기</h2>
          </div>
          <p className="text-sm text-[#786D65]">
            앞으로 어떤 자격증과 툴을 익히면 좋을지 아이템으로 모아 방에 배치하고, 추천 준비 팁까지 확인합니다.
          </p>
        </div>
      </section>

      {/* 4 Cultural Planner Tracks Preview */}
      <section className="cozy-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg sm:text-xl text-[#3B322C]">네 가지 문화기획 포지션</h2>
            <p className="text-sm text-[#786D65] mt-0.5">
              테스트 결과에 따라 기획의 방 분위기와 맞춤 역량 아이템·퀘스트가 달라집니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGuide}
            className="text-sm font-semibold text-[#3391DE] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            데이터 노트에서 역량 비교 보기
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(PLANNER_PROFILES).map((track) => (
            <div
              key={track.id}
              className="rounded-[20px] border border-[#EAE2D3] p-4 flex flex-col justify-between"
              style={{
                background: `linear-gradient(180deg, ${track.roomTheme.wallTop} 0%, #FFFFFF 100%)`,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base text-[#3B322C]">{track.name}</h3>
                  <PixelItemSprite itemId={track.recommendedStarterItemId} size={38} />
                </div>
                <p className="text-xs text-[#786D65] leading-relaxed">{track.tagline}</p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#3B322C]/10 text-[11px] text-[#786D65] truncate">
                {track.keywords.slice(0, 3).join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Planning Background Summary Banner */}
      <section className="cozy-card p-6 bg-[#F2FBF3] border-[#D3EFD6]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#49A554]">
              <BarChart3 className="w-4 h-4" />
              <span>기획 배경 요약 · 왜 나에게 맞는 분야 탐색이 필요할까요?</span>
            </div>
            <h2 className="text-lg sm:text-xl text-[#3B322C]">
              “문화기획자가 되고 싶은데, 어떤 분야를 준비해야 할까요?”
            </h2>
            <p className="text-sm text-[#786D65] leading-relaxed">
              막상 문화기획을 준비하다 보면 같은 ‘기획자’라도 공연 현장 큐시트, 동네 공간 답사, SNS·웹 프로토타이핑,
              커뮤니티 기록화처럼 다루는 툴과 실무가 전혀 다르다는 걸 알게 됩니다. 무작정 모든 스펙을 쫓기보다 나와 잘 맞는
              세부 트랙을 먼저 찾아보면, 어떤 자격증과 작은 프로젝트부터 시작할지 훨씬 또렷해집니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            className="cozy-btn cozy-btn-blue px-5 py-2.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
          >
            데이터 노트 확인하기
          </button>
        </div>
      </section>
    </div>
  );
};
