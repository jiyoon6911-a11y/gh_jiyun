import React from 'react';
import { BarChart3, BookOpen, Mail, User } from 'lucide-react';
import { PLANNER_PROFILES, PLATFORM_DATA, QUESTS } from '../data/plannerData';
import { PlannerTypeId, UserProgress } from '../types/planner';
import { PixelItemSprite } from './PixelArtItems';

interface GuideViewProps {
  progress: UserProgress;
  onSelectTrackToRoom: (typeId: PlannerTypeId) => void;
}

const TRACK_ORDER: PlannerTypeId[] = ['festival', 'local', 'digital', 'archive'];

export const GuideView: React.FC<GuideViewProps> = ({
  progress,
  onSelectTrackToRoom,
}) => {
  const savedNotes = QUESTS.filter(
    (q) =>
      q.kind !== 'scenario' &&
      (progress.completedQuestIds.includes(q.id) || progress.questNotes[q.id])
  );

  return (
    <div className="space-y-6">
      {/* 1. Intro Stats Bar Chart + Creator Info */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 cozy-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#49A554] mb-1">
              <BarChart3 className="w-4 h-4" />
              <span>DATA NOTE · 신입 문화기획 채용 역량 비중</span>
            </div>
            <h1 className="text-xl sm:text-2xl text-[#3B322C]">
              실무 현장에서 요구하는 핵심 역량 분포
            </h1>
            <p className="text-sm text-[#786D65] mt-1">
              현장 운영과 커뮤니케이션부터 기획서·예산 정산, 디지털 활용 역량까지의 비중을 정리했습니다.
            </p>

            {/* Cozy Rounded Bar Chart */}
            <div className="mt-6 space-y-4">
              {PLATFORM_DATA.introStats.map((stat, idx) => {
                const barColors = ['#6BCB77', '#4DABF7', '#5AC8C8', '#FFD93D'];
                const barColor = barColors[idx % barColors.length];
                return (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium text-[#3B322C]">{stat.label}</span>
                      <span className="font-cozy text-sm text-[#3B322C] tabular-nums shrink-0">
                        {stat.value}
                        {stat.unit}
                      </span>
                    </div>
                    <div className="w-full h-4 rounded-full bg-[#FAF8F2] border border-[#EAE2D3] overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stat.value}%`,
                          backgroundColor: barColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Source Area */}
          <div className="mt-6 pt-4 border-t border-[#EAE2D3] space-y-1.5">
            <div className="text-xs font-bold text-[#3B322C]">
              출처 (Source) · 자체 수집 채용 공고 역량 키워드 및 공공 통계 기반 재구성
            </div>
            <ul className="text-xs text-[#786D65] space-y-1">
              {PLATFORM_DATA.sources.map((src) => (
                <li key={src}>· {src}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Creator / Planner Info Card */}
        <div className="lg:col-span-5 cozy-card p-6 bg-[#F3FAFF] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCEBF7] pb-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#3391DE]" />
                <span className="font-cozy text-base text-[#3B322C]">
                  기획자 &amp; 개발자 정보
                </span>
              </div>
              <span className="text-xs font-semibold text-[#786D65]">MY IDEA ROOM</span>
            </div>

            <div className="rounded-[20px] bg-white border border-[#EAE2D3] p-5 space-y-3.5 shadow-[0_4px_14px_rgba(59,50,44,0.04)]">
              <div>
                <div className="text-[11px] font-bold text-[#786D65]">이름 / 소속</div>
                <div className="text-sm sm:text-base font-bold text-[#3B322C] mt-0.5">
                  홍지윤 (한림대학교 디지털인문예술전공 / 디지털미디어콘텐츠전공 23학번)
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#EAE2D3]">
                <div className="text-[11px] font-bold text-[#786D65]">연락처</div>
                <a
                  href="mailto:wasabi0724@naver.com"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3391DE] hover:underline mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>wasabi0724@naver.com</span>
                </a>
              </div>

              <div className="pt-2.5 border-t border-[#EAE2D3]">
                <div className="text-[11px] font-bold text-[#786D65] mb-1">한 줄 소개</div>
                <p className="text-sm text-[#3B322C] leading-relaxed bg-[#FAF8F2] rounded-[14px] border border-[#EAE2D3] p-3.5">
                  “저 역시 공연, 로컬, 디지털 콘텐츠를 넘나들며 나와 가장 잘 맞는 문화기획의 방향을 찾아가는 중입니다.”
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#DCEBF7] text-xs font-medium text-[#786D65]">
            Built with AI + HTML/CSS/JS · Deployed on Vercel
          </div>
        </div>
      </section>

      {/* 3. Track Competency Comparison Cards */}
      <section className="cozy-card p-6">
        <div className="mb-5">
          <h2 className="text-lg sm:text-xl text-[#3B322C]">
            4가지 문화기획 트랙별 역량 비교
          </h2>
          <p className="text-sm text-[#786D65] mt-1">
            각 포지션에서 자주 쓰이는 실무 키워드와 우대 툴을 한눈에 비교해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TRACK_ORDER.map((id) => {
            const trackData = PLATFORM_DATA.tracks[id];
            const profile = PLANNER_PROFILES[id];
            const isMyTrack = progress.plannerType === id;

            return (
              <div
                key={id}
                className="rounded-[22px] border border-[#EAE2D3] p-5 flex flex-col justify-between"
                style={{
                  background: `linear-gradient(180deg, ${profile.roomTheme.wallTop} 0%, #FFFFFF 55%)`,
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-[#EAE2D3] pb-3">
                    <div>
                      <div className="text-[11px] font-semibold text-[#786D65]">
                        {isMyTrack ? '현재 내 진단 유형' : profile.roomTheme.themeLabel}
                      </div>
                      <h3 className="text-lg text-[#3B322C] mt-0.5">
                        {trackData.name}
                      </h3>
                      <p className="text-xs text-[#786D65] mt-1">{profile.tagline}</p>
                    </div>
                    <PixelItemSprite itemId={profile.recommendedStarterItemId} size={46} />
                  </div>

                  <div className="bg-white rounded-[16px] border border-[#EAE2D3] p-4 space-y-2.5">
                    <div>
                      <div className="text-[11px] font-bold text-[#786D65] mb-1">
                        핵심 역량 키워드
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#3B322C]">
                        {trackData.keywords.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#EAE2D3]">
                      <div className="text-[11px] font-bold text-[#786D65] mb-1">
                        주요 활용 툴
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#3B322C]">
                        {trackData.tools.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {!isMyTrack && (
                  <button
                    type="button"
                    onClick={() => onSelectTrackToRoom(id)}
                    className="cozy-btn cozy-btn-cream mt-4 w-full py-2.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    이 트랙을 내 기획의 방 테마로 적용하기
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Saved Manifesto & Quest Notes Archive */}
      <section className="cozy-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-[#49A554]" />
          <h2 className="text-lg text-[#3B322C]">
            나의 한 줄 선언문 &amp; 퀘스트 기록 ({savedNotes.length})
          </h2>
        </div>

        {progress.manifesto && (
          <div className="rounded-[18px] bg-[#F2FBF3] border border-[#CBEBD0] p-4 mb-4">
            <div className="text-xs font-bold text-[#49A554] mb-1">나의 한 줄 기획 선언문</div>
            <p className="text-base font-bold text-[#3B322C]">“{progress.manifesto}”</p>
          </div>
        )}

        {savedNotes.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-[#DFD5C3] bg-[#FAF8F2] p-6 text-center text-sm text-[#786D65]">
            아직 작성한 실무 퀘스트 메모가 없습니다. ‘ROOM’에서 첫 퀘스트를 완료해 보세요.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedNotes.map((quest) => (
              <div key={quest.id} className="rounded-[18px] border border-[#EAE2D3] bg-[#FAF8F2] p-4">
                <div className="text-xs text-[#786D65] mb-1">
                  {quest.category === '공통'
                    ? '공통 필수'
                    : PLANNER_PROFILES[quest.category].name}
                </div>
                <h3 className="text-sm font-bold text-[#3B322C]">{quest.title}</h3>
                <p className="text-sm text-[#3B322C] bg-white rounded-[12px] border border-[#EAE2D3] p-3 mt-2.5 whitespace-pre-wrap">
                  {progress.questNotes[quest.id] || '퀘스트를 완료했습니다.'}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
