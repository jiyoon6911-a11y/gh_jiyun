import React from 'react';
import { ArrowLeftRight, Lightbulb, PackageMinus, X } from 'lucide-react';
import { PLANNER_PROFILES, ROOM_SLOTS, SHOP_ITEMS } from '../data/plannerData';
import { PlannerTypeId, RoomSlotId, ShopItem } from '../types/planner';
import { PixelItemSprite, PixelPlannerAvatar } from './PixelArtItems';

interface PixelRoomCanvasProps {
  plannerType: PlannerTypeId | null;
  level: number;
  manifesto: string;
  placedItems: Partial<Record<RoomSlotId, string>>;
  placingItemId: string | null;
  selectedSlotId: RoomSlotId | null;
  onSlotClick: (slotId: RoomSlotId) => void;
  onCancelPlacing: () => void;
  onAutoPlace: (itemId: string) => void;
  onRemoveFromSlot: (slotId: RoomSlotId) => void;
  onStartMoveFromSlot: (slotId: RoomSlotId, itemId: string) => void;
}

const DEFAULT_ROOM_THEME = {
  wallTop: '#E9F8EB',
  wallBottom: '#D8F1DC',
  trimColor: '#6BCB77',
  floorTop: '#F3E1C4',
  floorBottom: '#E6CEAA',
  rugColor: '#D5F2D9',
  rugBorder: '#6BCB77',
  accentHex: '#6BCB77',
  windowSkyTop: '#7CC6FE',
  windowSkyBottom: '#BCE3FF',
  themeLabel: '산뜻한 리프 아틀리에 룸',
};

export const PixelRoomCanvas: React.FC<PixelRoomCanvasProps> = ({
  plannerType,
  level,
  manifesto,
  placedItems,
  placingItemId,
  selectedSlotId,
  onSlotClick,
  onCancelPlacing,
  onAutoPlace,
  onRemoveFromSlot,
  onStartMoveFromSlot,
}) => {
  const theme = plannerType ? PLANNER_PROFILES[plannerType].roomTheme : DEFAULT_ROOM_THEME;
  const placingItem: ShopItem | undefined = placingItemId
    ? SHOP_ITEMS.find((i) => i.id === placingItemId)
    : undefined;

  const selectedItemId = selectedSlotId ? placedItems[selectedSlotId] : undefined;
  const selectedItem = selectedItemId ? SHOP_ITEMS.find((i) => i.id === selectedItemId) : undefined;
  const selectedSlotMeta = selectedSlotId
    ? ROOM_SLOTS.find((s) => s.id === selectedSlotId)
    : undefined;

  const renderSlotButton = (slotId: RoomSlotId, sizeClass = 'w-16 h-16 sm:w-20 sm:h-20') => {
    const slotMeta = ROOM_SLOTS.find((s) => s.id === slotId)!;
    const itemId = placedItems[slotId];
    const item = itemId ? SHOP_ITEMS.find((i) => i.id === itemId) : undefined;
    const isCompatibleTarget = placingItem ? placingItem.zone === slotMeta.zone : false;
    const isSelected = selectedSlotId === slotId;

    return (
      <button
        key={slotId}
        type="button"
        onClick={() => onSlotClick(slotId)}
        title={item ? `${item.name} (${slotMeta.label})` : `${slotMeta.label} 빈 자리`}
        className={`relative ${sizeClass} rounded-[18px] flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B322C] ${
          isCompatibleTarget
            ? 'border-2 border-dashed border-[#4DABF7] bg-white/90 hover:scale-105 shadow-[0_6px_16px_rgba(77,171,247,0.28)]'
            : isSelected
              ? 'bg-white/95 ring-2 ring-[#6BCB77] shadow-[0_8px_18px_rgba(107,203,119,0.28)] -translate-y-1'
              : item
                ? 'hover:scale-105 hover:bg-white/55'
                : 'border-2 border-dashed border-[#3B322C]/15 hover:border-[#3B322C]/35 bg-white/25'
        }`}
      >
        {item ? (
          <div className="flex flex-col items-center">
            <PixelItemSprite itemId={item.id} size={50} />
          </div>
        ) : (
          <span className="text-[10px] font-medium text-[#786D65] px-1.5 text-center leading-tight">
            {isCompatibleTarget ? '여기에 놓기' : slotMeta.label}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="cozy-card p-5 sm:p-6 space-y-4">
      {/* Canvas Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#786D65]">
          <span className="font-cozy text-base text-[#3B322C]">나의 기획의 방</span>
          <span aria-hidden="true">·</span>
          <span>{theme.themeLabel}</span>
        </div>
        <span className="text-xs font-medium text-[#786D65] tabular-nums">
          배치된 역량 {Object.values(placedItems).filter(Boolean).length} / 9칸
        </span>
      </div>

      {/* Saved Manifesto Banner */}
      {manifesto && (
        <div className="rounded-[16px] bg-[#FAF8F2] border border-[#EAE2D3] px-4 py-2.5 text-xs sm:text-sm text-[#3B322C]">
          <span className="font-bold text-[#49A554] mr-2">한 줄 기획 선언문</span>
          <span>“{manifesto}”</span>
        </div>
      )}

      {/* Placement Mode Banner */}
      {placingItem && (
        <div className="rounded-[18px] bg-[#E8F4FE] border border-[#BBDDFB] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm font-medium text-[#3B322C]">
            <strong>{placingItem.name}</strong>을(를) 놓을 점선 칸을 클릭해 주세요.
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAutoPlace(placingItem.id)}
              className="cozy-btn cozy-btn-green px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              빈 칸에 자동 배치
            </button>
            <button
              type="button"
              onClick={onCancelPlacing}
              className="cozy-btn cozy-btn-cream inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>취소</span>
            </button>
          </div>
        </div>
      )}

      {/* 2.5D Cozy Animal Crossing Room Diorama */}
      <div className="rounded-[24px] border border-[#E2D9C8] overflow-hidden shadow-[inset_0_2px_10px_rgba(59,50,44,0.04)] select-none">
        {/* Pastel Wall with Soft Gradient */}
        <div
          className="relative px-4 sm:px-7 pt-6 pb-7"
          style={{
            background: `linear-gradient(180deg, ${theme.wallTop} 0%, ${theme.wallBottom} 100%)`,
          }}
        >
          {/* Soft Wall Trim Molding */}
          <div
            className="absolute top-0 left-0 right-0 h-2.5 opacity-75"
            style={{ backgroundColor: theme.trimColor }}
          />

          {/* Wall Row: Rounded Arched Window + 3 Wall Slots */}
          <div className="relative z-10 mt-1 grid grid-cols-4 gap-3 sm:gap-5 items-center">
            {/* Cozy Rounded Window */}
            <div className="flex justify-center">
              <div
                className="w-20 h-24 sm:w-24 sm:h-28 rounded-t-[40px] rounded-b-[14px] p-1.5 bg-[#FFFDF9] border-2 border-[#D7CCB8] shadow-[0_6px_14px_rgba(59,50,44,0.08)]"
                aria-hidden="true"
              >
                <div
                  className="w-full h-full rounded-t-[34px] rounded-b-[10px] relative overflow-hidden"
                  style={{
                    background: `linear-gradient(180deg, ${theme.windowSkyTop} 0%, ${theme.windowSkyBottom} 100%)`,
                  }}
                >
                  {/* Soft fluffy clouds */}
                  <div className="absolute top-4 left-2 w-8 h-3.5 rounded-full bg-white/90" />
                  <div className="absolute top-2.5 left-4 w-5 h-3 rounded-full bg-white/90" />
                  <div className="absolute bottom-5 right-2 w-9 h-3.5 rounded-full bg-white/80" />
                  {/* Warm window frame crossbars */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[#FFFDF9]" />
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-[#FFFDF9]" />
                </div>
              </div>
            </div>

            {/* 3 Wall Slots */}
            <div className="flex justify-center">{renderSlotButton('wall-left')}</div>
            <div className="flex justify-center">{renderSlotButton('wall-center')}</div>
            <div className="flex justify-center">{renderSlotButton('wall-right')}</div>
          </div>

          {/* Planner Character + 2.5D Rounded Oak Desk */}
          <div className="relative z-10 mt-6 flex flex-col sm:flex-row items-center sm:items-end justify-center gap-4 sm:gap-5">
            {/* Unobstructed 2.5D Character Spot */}
            <div className="flex flex-col items-center shrink-0 z-20 sm:-mb-2">
              <div className="mb-1 bg-white/95 border border-[#EAE2D3] rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#3B322C] shadow-[0_2px_8px_rgba(59,50,44,0.06)]">
                {plannerType ? PLANNER_PROFILES[plannerType].shortName : '예비 기획자'}
              </div>
              <div className="animate-float-gentle">
                <PixelPlannerAvatar plannerType={plannerType} level={level} size={98} />
              </div>
            </div>

            {/* 2.5D Rounded Oak Desk */}
            <div className="w-full max-w-md rounded-[22px] bg-[#E5C49F] border-2 border-[#C8A47E] shadow-[0_10px_20px_rgba(59,50,44,0.12)] px-3 sm:px-5 pt-3 pb-3 relative z-20">
              <div className="grid grid-cols-3 gap-2 sm:gap-3 items-end justify-items-center -mt-10 mb-1">
                {renderSlotButton('desk-left', 'w-16 h-16 sm:w-20 sm:h-20')}
                {renderSlotButton('desk-center', 'w-16 h-16 sm:w-20 sm:h-20')}
                {renderSlotButton('desk-right', 'w-16 h-16 sm:w-20 sm:h-20')}
              </div>
              <div className="h-3 rounded-b-[16px] bg-[#D1AD84] -mx-3 sm:-mx-5 -mb-3 mt-1 border-t border-[#C49E76]" />
            </div>
          </div>

          {/* Baseboard */}
          <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#FFFDF9]/80 border-t border-[#E0D6C5]" />
        </div>

        {/* 2.5D Warm Wooden Floor & Cozy Rug */}
        <div
          className="px-4 sm:px-8 py-6 relative"
          style={{
            background: `linear-gradient(180deg, ${theme.floorTop} 0%, ${theme.floorBottom} 100%)`,
          }}
        >
          {/* Soft floor wood plank lines */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0px, transparent 26px, #B89368 26px, #B89368 28px)',
            }}
          />

          {/* Cozy Rounded Rug */}
          <div
            className="relative z-10 mx-auto max-w-lg rounded-[32px] border-2 px-4 py-3.5 grid grid-cols-3 gap-2 sm:gap-6 items-center justify-items-center shadow-[0_6px_16px_rgba(59,50,44,0.08)]"
            style={{
              backgroundColor: theme.rugColor,
              borderColor: theme.rugBorder,
            }}
          >
            {renderSlotButton('floor-left', 'w-16 h-16 sm:w-20 sm:h-20')}
            {renderSlotButton('floor-center', 'w-16 h-16 sm:w-20 sm:h-20')}
            {renderSlotButton('floor-right', 'w-16 h-16 sm:w-20 sm:h-20')}
          </div>
        </div>
      </div>

      {/* Selected Competency Item Guide Card (Tooltip / Guide) */}
      {selectedItem && selectedSlotMeta && !placingItem ? (
        <div className="rounded-[20px] bg-[#FFFDF7] border border-[#E2D9C8] p-4 shadow-[0_6px_16px_rgba(59,50,44,0.06)] space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-[16px] bg-[#FAF8F2] border border-[#EAE2D3] flex items-center justify-center shrink-0">
                <PixelItemSprite itemId={selectedItem.id} size={40} />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-[#786D65]">
                  {selectedSlotMeta.label} · {selectedItem.group === 'common' ? '공통 필수 역량' : '트랙 맞춤 역량'}
                </div>
                <div className="text-base font-bold text-[#3B322C] truncate">
                  {selectedItem.name}
                </div>
                <p className="text-xs text-[#786D65]">{selectedItem.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onStartMoveFromSlot(selectedSlotMeta.id, selectedItem.id)}
                className="cozy-btn cozy-btn-blue inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>위치 옮기기</span>
              </button>
              <button
                type="button"
                onClick={() => onRemoveFromSlot(selectedSlotMeta.id)}
                className="cozy-btn cozy-btn-cream inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
              >
                <PackageMinus className="w-3.5 h-3.5" />
                <span>보관함으로</span>
              </button>
            </div>
          </div>

          <div className="rounded-[14px] bg-[#FFF9E2] border border-[#F5E4A4] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#3B322C]">
            <Lightbulb className="w-4 h-4 text-[#D6A100] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold mr-1.5">추천 준비 팁:</span>
              <span className="leading-relaxed">{selectedItem.guideTip}</span>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-xs text-[#786D65]">
          방에 배치한 자격증·툴 아이템을 클릭하면 추천 준비 팁 가이드가 열립니다.
        </p>
      )}
    </div>
  );
};
