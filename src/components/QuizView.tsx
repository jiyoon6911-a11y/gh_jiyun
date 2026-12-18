import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { PLANNER_PROFILES, QUIZ_QUESTIONS, SHOP_ITEMS } from '../data/plannerData';
import { PlannerTypeId } from '../types/planner';
import { PixelItemSprite, PixelPlannerAvatar } from './PixelArtItems';

interface QuizViewProps {
  currentType: PlannerTypeId | null;
  savedAnswers: Record<string, string>;
  onCompleteQuiz: (resultType: PlannerTypeId, answers: Record<string, string>) => void;
  onGoToRoom: () => void;
}

function calculatePlannerType(answers: Record<string, string>): PlannerTypeId {
  const scores: Record<PlannerTypeId, number> = {
    festival: 0,
    local: 0,
    digital: 0,
    archive: 0,
  };

  QUIZ_QUESTIONS.forEach((q) => {
    const selectedId = answers[q.id];
    const option = q.options.find((o) => o.id === selectedId);
    if (option) {
      scores.festival += option.scores.festival;
      scores.local += option.scores.local;
      scores.digital += option.scores.digital;
      scores.archive += option.scores.archive;
    }
  });

  const ordered: PlannerTypeId[] = ['festival', 'local', 'digital', 'archive'];
  let best: PlannerTypeId = 'festival';
  let bestScore = -1;
  for (const key of ordered) {
    if (scores[key] > bestScore) {
      bestScore = scores[key];
      best = key;
    }
  }
  return best;
}

export const QuizView: React.FC<QuizViewProps> = ({
  currentType,
  savedAnswers,
  onCompleteQuiz,
  onGoToRoom,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(savedAnswers);
  const [showResult, setShowResult] = useState<boolean>(currentType !== null);

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const activeProfile = currentType ? PLANNER_PROFILES[currentType] : null;

  const handleSelectOption = (optionId: string) => {
    const updated = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(updated);

    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 160);
    } else {
      const diagnosed = calculatePlannerType(updated);
      onCompleteQuiz(diagnosed, updated);
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResult(false);
  };

  if (showResult && activeProfile) {
    const starterItem = SHOP_ITEMS.find(
      (item) => item.id === activeProfile.recommendedStarterItemId
    );

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div
          className="cozy-card p-6 sm:p-8"
          style={{
            background: `linear-gradient(180deg, ${activeProfile.roomTheme.wallTop} 0%, #FFFFFF 36%)`,
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#EAE2D3] pb-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#3391DE]">
                성향 테스트 진단 결과 · {activeProfile.roomTheme.themeLabel}
              </div>
              <h1 className="text-2xl sm:text-3xl text-[#3B322C]">
                {activeProfile.name}
              </h1>
              <p className="text-base text-[#786D65] font-medium">
                {activeProfile.tagline}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-white rounded-[22px] border border-[#EAE2D3] px-5 py-3.5 shadow-[0_6px_16px_rgba(59,50,44,0.06)] shrink-0">
              <PixelPlannerAvatar plannerType={activeProfile.id} level={1} size={68} />
              {starterItem && (
                <div className="border-l border-[#EAE2D3] pl-4 flex flex-col items-center">
                  <PixelItemSprite itemId={starterItem.id} size={46} />
                  <span className="text-[11px] font-medium text-[#786D65] mt-1">
                    추천 역량: {starterItem.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6">
            <div className="md:col-span-7 space-y-3">
              <h2 className="text-base text-[#3B322C]">특징 3줄 요약</h2>
              <ul className="space-y-3 bg-[#FAF8F2] rounded-[20px] border border-[#EAE2D3] p-5">
                {activeProfile.summaryLines.map((line, idx) => (
                  <li key={idx} className="text-sm text-[#3B322C] flex items-start gap-2.5">
                    <span className="font-cozy text-sm text-[#49A554] mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 space-y-3">
              <h2 className="text-base text-[#3B322C]">
                채용 공고 기반 핵심 역량 &amp; 우대 툴
              </h2>
              <div className="bg-[#FAF8F2] rounded-[20px] border border-[#EAE2D3] p-5 space-y-3">
                <div>
                  <div className="text-[11px] font-bold text-[#786D65] mb-1">
                    핵심 역량 키워드
                  </div>
                  <p className="text-sm font-semibold text-[#3B322C] leading-relaxed">
                    {activeProfile.keywords.join(' · ')}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#EAE2D3]">
                  <div className="text-[11px] font-bold text-[#786D65] mb-1">
                    실무 우대 툴
                  </div>
                  <p className="text-sm font-semibold text-[#3B322C]">
                    {activeProfile.tools.join(' · ')}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#EAE2D3] text-xs text-[#786D65]">
                  방 테마가 <strong className="text-[#3B322C]">{activeProfile.roomTheme.themeLabel}</strong>로 설정되었습니다.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="cozy-btn cozy-btn-cream inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>테스트 다시 풀기</span>
            </button>

            <button
              type="button"
              onClick={onGoToRoom}
              className="cozy-btn cozy-btn-green inline-flex items-center gap-2 px-6 py-3 text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>내 기획의 방으로 가기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="cozy-card p-6 sm:p-8">
        {/* Progress Header */}
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="text-xs font-semibold text-[#786D65]">
            문화기획자 성향 테스트
          </span>
          <span className="font-cozy text-sm text-[#49A554] tabular-nums">
            {currentQuestion.stepLabel}
          </span>
        </div>

        {/* Rounded Leaf Green Progress Bar */}
        <div className="w-full h-3.5 rounded-full bg-[#F3EFE4] border border-[#EAE2D3] mb-8 overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-[#6BCB77] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Prompt */}
        <h1 className="text-xl sm:text-2xl text-[#3B322C] mb-6 leading-snug text-balance">
          {currentQuestion.prompt}
        </h1>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full text-left rounded-[20px] border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                  isSelected
                    ? 'bg-[#E8F4FE] border-[#4DABF7] shadow-[0_6px_16px_rgba(77,171,247,0.16)]'
                    : 'bg-[#FAF8F2] border-[#EAE2D3] hover:bg-[#F3FAFF] hover:border-[#BBDDFB]'
                }`}
              >
                <span
                  className={`font-cozy text-xs px-2.5 py-1 rounded-full shrink-0 tabular-nums ${
                    isSelected
                      ? 'bg-[#4DABF7] text-white'
                      : 'bg-white text-[#786D65] border border-[#EAE2D3]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <div>
                  <div className="font-bold text-sm sm:text-base text-[#3B322C]">
                    {opt.label}
                  </div>
                  <div className="text-xs sm:text-sm text-[#786D65] mt-1">
                    {opt.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 pt-4 border-t border-[#EAE2D3] flex items-center justify-between">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            className="cozy-btn cozy-btn-cream inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>이전 질문</span>
          </button>

          {stepIndex < QUIZ_QUESTIONS.length - 1 ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={() => setStepIndex((prev) => prev + 1)}
              className="cozy-btn cozy-btn-blue inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>다음 질문</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={() => {
                const diagnosed = calculatePlannerType(answers);
                onCompleteQuiz(diagnosed, answers);
                setShowResult(true);
              }}
              className="cozy-btn cozy-btn-green inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>결과 확인하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
