import React from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  ExternalLink,
  Film,
  Globe,
  GraduationCap,
  Instagram,
  Mail,
  User,
  Users,
  Youtube,
} from 'lucide-react';
import { PLANNER_PROFILES, PLATFORM_DATA, QUESTS } from '../data/plannerData';
import { PlannerTypeId, UserProgress } from '../types/planner';
import { CreatorAvatar, PixelItemSprite } from './PixelArtItems';

interface GuideViewProps {
  progress: UserProgress;
  onSelectTrackToRoom: (typeId: PlannerTypeId) => void;
}

const TRACK_ORDER: PlannerTypeId[] = ['festival', 'local', 'digital', 'archive'];

const CREATOR_ACTIVITIES = [
  {
    id: 'hive',
    category: '교내활동',
    period: '2025.12.23 – 12.30',
    title: '2025 한림대&달랏대 국제협력 AI 워크숍 (HIVE Project)',
    org: '한림대학교 SW중심대학사업단',
    summary: '베트남 달랏대학교 연계 한국어 교육 및 달랏지역 AI 프로젝트 참여',
    accentBg: '#E8F4FE',
    accentColor: '#3391DE',
    Icon: Globe,
  },
  {
    id: 'connect',
    category: '교내활동',
    period: '2025.06.30 – 2026.12.31',
    title: '문화 콘텐츠 동아리 CON:NECT 회장',
    org: '한림대학교 디지털인문예술전공',
    summary: '외부 활동 컨택, 동아리 프로젝트 기획 및 회의 진행',
    accentBg: '#E9F8EB',
    accentColor: '#49A554',
    Icon: Users,
  },
  {
    id: 'gangwon',
    category: '대외활동',
    period: '2026.06.05 – 2026.12.04',
    title: '26 강원도시재생 청년크리에이터',
    org: '강원도시재생지원센터',
    summary: '닉네임 ‘우엉’으로 강원도시재생 소개 릴스 콘텐츠 제작',
    linkLabel: '@bouncy_gangwon',
    linkUrl: 'https://www.instagram.com/bouncy_gangwon/',
    accentBg: '#FFF7D6',
    accentColor: '#C49000',
    Icon: Film,
  },
  {
    id: 'annyeong',
    category: '인턴 (예정)',
    period: '2027.01.04 시작 예정',
    title: '안녕하는사이 인턴',
    org: '안녕하는사이',
    summary: '2027년 1월부터 현장 실무와 콘텐츠 기획 경험을 본격적으로 쌓아갈 예정인 인턴십',
    accentBg: '#E6F8F5',
    accentColor: '#2B9E8F',
    Icon: Briefcase,
  },
];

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
      {/* 1. Intro Stats Bar Chart + Visual Creator Character Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 cozy-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#49A554] mb-1">
              <BarChart3 className="w-4 h-4" />
              <span>DATA NOTE · 신입 문화기획 채용 역량 비중</span>
            </div>
            <h1 className="text-xl sm:text-2xl text-[#3B322C]">
              어떤 분야의 기획자가 되느냐에 따라 필요한 역량이 달라집니다
            </h1>
            <p className="text-sm text-[#786D65] mt-1">
              기획자를 꿈꾸지만 어디서부터 준비할지 고민될 때, 현장 운영부터 데이터·디지털 활용까지 실무에서 실제로 요구하는 비중을 먼저 살펴보세요.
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

        {/* 2. Visual Creator Character Profile Card */}
        <div className="lg:col-span-6 cozy-card p-6 bg-[#F3FAFF] flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#DCEBF7] pb-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#3391DE]" />
                <span className="font-cozy text-base text-[#3B322C]">
                  제작자 정보
                </span>
              </div>
              <span className="text-xs font-semibold text-[#786D65]">MY IDEA ROOM</span>
            </div>

            {/* Character + Education Showcase */}
            <div className="rounded-[22px] bg-white border border-[#EAE2D3] p-5 flex flex-col sm:flex-row items-center gap-5 shadow-[0_6px_16px_rgba(59,50,44,0.05)]">
              <div className="animate-float-gentle shrink-0">
                <CreatorAvatar size={116} />
              </div>

              <div className="flex-1 text-center sm:text-left space-y-2.5 min-w-0">
                <div>
                  <div className="text-xs font-semibold text-[#49A554]">
                    Planner &amp; Creator
                  </div>
                  <h2 className="text-2xl text-[#3B322C] mt-0.5">홍지윤</h2>
                </div>

                <div className="rounded-[14px] bg-[#FAF8F2] border border-[#EAE2D3] p-3 space-y-1 text-xs">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 font-bold text-[#3B322C]">
                    <GraduationCap className="w-3.5 h-3.5 text-[#3391DE] shrink-0" />
                    <span>한림대학교 (2023 ~ 졸업유예)</span>
                  </div>
                  <div className="text-[#786D65]">
                    주전공 디지털인문예술전공 · 복수전공 디지털미디어콘텐츠전공
                  </div>
                </div>
              </div>
            </div>

            {/* Visual SNS & Contact Channels */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#786D65] px-1">채널 및 연락처</div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="mailto:wasabi0724@naver.com"
                  className="cozy-btn cozy-btn-cream px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#3B322C] min-w-0"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E8F4FE] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 text-[#3391DE]" />
                  </span>
                  <span className="truncate">wasabi0724@naver.com</span>
                </a>

                <a
                  href="https://www.instagram.com/jithemax.404/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cozy-btn cozy-btn-cream px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#3B322C] min-w-0"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FFF0F3] flex items-center justify-center shrink-0">
                    <Instagram className="w-3.5 h-3.5 text-[#D64572]" />
                  </span>
                  <span className="truncate">@jithemax.404</span>
                </a>

                <a
                  href="https://www.youtube.com/@jithemax"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cozy-btn cozy-btn-cream px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#3B322C] min-w-0"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FFEFEF] flex items-center justify-center shrink-0">
                    <Youtube className="w-3.5 h-3.5 text-[#E03131]" />
                  </span>
                  <span className="truncate">YouTube @jithemax</span>
                </a>

                <a
                  href="https://blog.naver.com/jiyunnn_n"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cozy-btn cozy-btn-cream px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#3B322C] min-w-0"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E9F8EB] flex items-center justify-center shrink-0">
                    <BookOpen className="w-3.5 h-3.5 text-[#49A554]" />
                  </span>
                  <span className="truncate">Naver Blog</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Career & Activity Timeline */}
      <section className="cozy-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl text-[#3B322C]">
              주요 경력 및 활동 타임라인
            </h2>
            <p className="text-sm text-[#786D65] mt-0.5">
              교내 기획 동아리와 국제 워크숍, 도시재생 콘텐츠 제작을 거쳐 곧 시작할 실무 인턴십으로 이어지는 발자취입니다.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#786D65] tabular-nums">
            총 {CREATOR_ACTIVITIES.length}개 활동
          </span>
        </div>

        <div className="relative">
          {/* Desktop timeline connector bar */}
          <div
            className="hidden lg:block absolute top-6 left-8 right-8 h-1 rounded-full bg-[#EAE2D3]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {CREATOR_ACTIVITIES.map((act, idx) => {
              const IconComp = act.Icon;
              return (
                <div
                  key={act.id}
                  className="rounded-[22px] border border-[#EAE2D3] bg-[#FAF8F2] p-4 flex flex-col justify-between hover:bg-white transition-colors"
                >
                  <div className="space-y-3">
                    {/* Top Node Marker */}
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="w-11 h-11 rounded-[16px] border border-[#EAE2D3] flex items-center justify-center shadow-[0_3px_10px_rgba(59,50,44,0.05)]"
                        style={{ backgroundColor: act.accentBg }}
                      >
                        <IconComp className="w-5 h-5" style={{ color: act.accentColor }} />
                      </div>

                      <div className="text-right">
                        <div className="text-[11px] font-bold" style={{ color: act.accentColor }}>
                          0{idx + 1} · {act.category}
                        </div>
                        <div className="text-[11px] text-[#786D65] tabular-nums">
                          {act.period}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base text-[#3B322C] leading-snug">
                        {act.title}
                      </h3>
                      <div className="text-xs font-semibold text-[#786D65] mt-1">
                        {act.org}
                      </div>
                    </div>

                    <p className="text-xs text-[#786D65] leading-relaxed">
                      {act.summary}
                    </p>
                  </div>

                  {act.linkUrl && act.linkLabel && (
                    <a
                      href={act.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 pt-2.5 border-t border-[#EAE2D3] inline-flex items-center gap-1.5 text-xs font-bold text-[#3391DE] hover:underline"
                    >
                      <span>{act.linkLabel} 바로가기</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Track Competency Comparison Cards */}
      <section className="cozy-card p-6">
        <div className="mb-5">
          <h2 className="text-lg sm:text-xl text-[#3B322C]">
            나에게 맞는 문화기획 트랙은 어디일까? 4가지 분야 역량 비교
          </h2>
          <p className="text-sm text-[#786D65] mt-1">
            공연·로컬·디지털·아카이빙 분야마다 자주 쓰는 실무 키워드와 툴이 다릅니다. 끌리는 분야를 비교해 보세요.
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
