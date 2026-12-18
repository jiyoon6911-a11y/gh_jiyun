import React from 'react';
import { PlannerTypeId } from '../types/planner';

interface CozyItemProps {
  itemId: string;
  className?: string;
  size?: number;
}

export const PixelItemSprite: React.FC<CozyItemProps> = ({
  itemId,
  className = '',
  size = 52,
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    className,
    'aria-hidden': true as const,
  };

  switch (itemId) {
    // 1. 기획서 바인더
    case 'planner_binder':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="15" y="10" width="34" height="44" rx="8" fill="#6BCB77" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="15" y="10" width="10" height="44" rx="5" fill="#52B560" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="29" y="18" width="15" height="10" rx="3" fill="#FFFDF9" stroke="#4D423A" strokeWidth="2" />
          <line x1="32" y1="22" x2="41" y2="22" stroke="#6BCB77" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="32" y1="25" x2="38" y2="25" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="22" r="2" fill="#FFFDF9" />
          <circle cx="20" cy="32" r="2" fill="#FFFDF9" />
          <circle cx="20" cy="42" r="2" fill="#FFFDF9" />
          <path d="M44 12 C46 12 47 14 47 17" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    // 2. MOS Master / 엑셀
    case 'mos_excel':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="20" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="10" y="12" width="44" height="34" rx="9" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="14" y="16" width="36" height="24" rx="5" fill="#EBF9EE" />
          <rect x="14" y="16" width="36" height="7" rx="3" fill="#6BCB77" />
          <line x1="25" y1="23" x2="25" y2="40" stroke="#BEE8C4" strokeWidth="2" />
          <line x1="37" y1="23" x2="37" y2="40" stroke="#BEE8C4" strokeWidth="2" />
          <line x1="14" y1="31" x2="50" y2="31" stroke="#BEE8C4" strokeWidth="2" />
          <rect x="24" y="46" width="16" height="5" rx="2.5" fill="#E8DFD1" stroke="#4D423A" strokeWidth="2" />
          <circle cx="46" cy="18" r="7" fill="#FFD93D" stroke="#4D423A" strokeWidth="2" />
          <text x="46" y="21" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3B322C">X</text>
        </svg>
      );

    // 3. ADsP / 데이터 노트
    case 'adsp_note':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="14" y="11" width="36" height="42" rx="9" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="19" y="16" width="26" height="32" rx="5" fill="#FFFFFF" />
          <rect x="23" y="34" width="4" height="10" rx="2" fill="#4DABF7" />
          <rect x="30" y="27" width="4" height="17" rx="2" fill="#6BCB77" />
          <rect x="37" y="22" width="4" height="22" rx="2" fill="#FFD93D" />
          <path d="M23 28 L31 22 L39 18" fill="none" stroke="#4D423A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23" cy="28" r="2" fill="#4D423A" />
          <circle cx="31" cy="22" r="2" fill="#4D423A" />
          <circle cx="39" cy="18" r="2" fill="#4D423A" />
        </svg>
      );

    // 4. 공연기획전문가 자격증
    case 'festival_cert':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="55" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="10" y="13" width="44" height="34" rx="8" fill="#FFF7DF" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="14" y="17" width="36" height="26" rx="5" fill="#FFFFFF" stroke="#FFD93D" strokeWidth="2" />
          <line x1="20" y1="24" x2="36" y2="24" stroke="#4D423A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="30" x2="32" y2="30" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="35" x2="29" y2="35" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 36 L37 51 L43 47 L49 51 L46 36 Z" fill="#4DABF7" stroke="#4D423A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="43" cy="33" r="7" fill="#FFD93D" stroke="#4D423A" strokeWidth="2.2" />
          <circle cx="43" cy="33" r="3" fill="#FFF7DF" />
        </svg>
      );

    // 5. 큐시트 클립보드
    case 'cuesheet_board':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="17" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="15" y="13" width="34" height="40" rx="8" fill="#E3B786" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="19" y="18" width="26" height="31" rx="4" fill="#FFFFFF" />
          <rect x="24" y="9" width="16" height="7" rx="3.5" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.2" />
          <circle cx="24" cy="25" r="2" fill="#6BCB77" />
          <line x1="29" y1="25" x2="40" y2="25" stroke="#4D423A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="32" r="2" fill="#FFD93D" />
          <line x1="29" y1="32" x2="40" y2="32" stroke="#4D423A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="39" r="2" fill="#4DABF7" />
          <line x1="29" y1="39" x2="38" y2="39" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // 6. 무대·음향 가이드
    case 'sound_guide':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="17" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="18" y="20" width="28" height="31" rx="8" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.5" />
          <circle cx="32" cy="38" r="8" fill="#3B322C" />
          <circle cx="32" cy="38" r="4" fill="#FFD93D" />
          <circle cx="32" cy="26" r="3" fill="#FFFFFF" stroke="#4D423A" strokeWidth="1.8" />
          <path d="M12 24 C9 20 9 14 13 11" fill="none" stroke="#6BCB77" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 24 C55 20 55 14 51 11" fill="none" stroke="#6BCB77" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="13" r="6" fill="#FFD93D" stroke="#4D423A" strokeWidth="2.2" />
        </svg>
      );

    // 7. 현장 안전 매뉴얼
    case 'safety_manual':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <path d="M32 10 L49 17 V31 C49 42 41 49 32 53 C23 49 15 42 15 31 V17 Z" fill="#FFD93D" stroke="#4D423A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 15 L44 20 V30 C44 38 38 44 32 47 C26 44 20 38 20 30 V20 Z" fill="#FFFFFF" />
          <path d="M26 30 L30 34 L38 25" fill="none" stroke="#6BCB77" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 8. 문화예술전문인 수료증
    case 'local_cert':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="55" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="11" y="13" width="42" height="34" rx="8" fill="#E9F8EB" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="15" y="17" width="34" height="26" rx="5" fill="#FFFFFF" stroke="#6BCB77" strokeWidth="2" />
          <line x1="20" y1="24" x2="36" y2="24" stroke="#4D423A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="30" x2="31" y2="30" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="41" cy="34" r="7" fill="#6BCB77" stroke="#4D423A" strokeWidth="2.2" />
          <path d="M38 34 L40.5 36.5 L44.5 32" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 9. 로컬 답사 지도
    case 'local_map':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="55" rx="20" ry="4" fill="#3B322C" opacity="0.12" />
          <path d="M10 18 L24 13 L40 18 L54 13 V46 L40 51 L24 46 L10 51 Z" fill="#FFFDF9" stroke="#4D423A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 13 V46 M40 18 V51" stroke="#E2D9C8" strokeWidth="2" />
          <path d="M14 34 Q28 24 38 36 T50 28" fill="none" stroke="#4DABF7" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 17 C29 17 26 21 26 25 C26 30 34 37 34 37 C34 37 42 30 42 25 C42 21 39 17 34 17 Z" fill="#6BCB77" stroke="#4D423A" strokeWidth="2.2" />
          <circle cx="34" cy="24" r="3" fill="#FFFFFF" />
        </svg>
      );

    // 10. 공간 도면 보드
    case 'space_blueprint':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="19" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="11" y="13" width="42" height="36" rx="8" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="16" y="18" width="32" height="26" rx="4" fill="#E7F4FF" />
          <rect x="19" y="21" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#4DABF7" strokeWidth="2" />
          <rect x="34" y="21" width="11" height="20" rx="2" fill="#FFFFFF" stroke="#6BCB77" strokeWidth="2" />
          <rect x="19" y="34" width="12" height="7" rx="2" fill="#FFD93D" />
        </svg>
      );

    // 11. 이해관계자 협업 노트
    case 'stakeholder_note':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="14" y="12" width="36" height="40" rx="9" fill="#FFD93D" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="19" y="17" width="26" height="30" rx="5" fill="#FFFFFF" />
          <circle cx="27" cy="26" r="4" fill="#6BCB77" stroke="#4D423A" strokeWidth="1.8" />
          <circle cx="37" cy="26" r="4" fill="#4DABF7" stroke="#4D423A" strokeWidth="1.8" />
          <path d="M22 39 C22 34 32 34 32 39 M32 39 C32 34 42 34 42 39" fill="none" stroke="#4D423A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // 12. Figma / Adobe 툴박스
    case 'design_toolbox':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="20" ry="4" fill="#3B322C" opacity="0.12" />
          <path d="M24 17 V14 C24 11.5 26 10 28.5 10 H35.5 C38 10 40 11.5 40 14 V17" fill="none" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="11" y="17" width="42" height="33" rx="9" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="11" y="17" width="42" height="12" rx="6" fill="#74C2FB" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="27" y="25" width="10" height="7" rx="3" fill="#FFD93D" stroke="#4D423A" strokeWidth="2" />
          <circle cx="22" cy="39" r="4" fill="#6BCB77" stroke="#4D423A" strokeWidth="1.8" />
          <circle cx="42" cy="39" r="4" fill="#FFFFFF" stroke="#4D423A" strokeWidth="1.8" />
        </svg>
      );

    // 13. HTML·Vercel 배포 노트
    case 'web_deploy_note':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="20" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="11" y="14" width="42" height="31" rx="8" fill="#3B322C" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="15" y="18" width="34" height="22" rx="4" fill="#E7F4FF" />
          <path d="M32 21 L39 33 H25 Z" fill="#3B322C" />
          <rect x="7" y="45" width="50" height="6" rx="3" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2.5" />
          <circle cx="49" cy="14" r="6" fill="#6BCB77" stroke="#4D423A" strokeWidth="2" />
        </svg>
      );

    // 14. GA 대시보드
    case 'ga_dashboard':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="55" rx="19" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="10" y="13" width="44" height="34" rx="9" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="15" y="18" width="34" height="24" rx="5" fill="#FFF7DF" />
          <rect x="20" y="30" width="5" height="9" rx="2.5" fill="#FFD93D" />
          <rect x="29" y="25" width="5" height="14" rx="2.5" fill="#4DABF7" />
          <rect x="38" y="21" width="5" height="18" rx="2.5" fill="#6BCB77" />
          <circle cx="45" cy="17" r="4" fill="#FFD93D" stroke="#4D423A" strokeWidth="1.8" />
        </svg>
      );

    // 15. AI 프롬프트북
    case 'ai_prompt_book':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="14" y="11" width="36" height="42" rx="9" fill="#82C8E5" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="19" y="17" width="26" height="18" rx="5" fill="#FFFFFF" />
          <path d="M32 20 L34 24 L38 26 L34 28 L32 32 L30 28 L26 26 L30 24 Z" fill="#FFD93D" stroke="#4D423A" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="22" y1="41" x2="42" y2="41" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="46" x2="35" y2="46" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // 16. Notion 아카이브
    case 'notion_archive':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="18" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="13" y="12" width="38" height="40" rx="9" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="13" y="12" width="38" height="10" rx="6" fill="#FAF8F2" stroke="#4D423A" strokeWidth="2.5" />
          <text x="32" y="42" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#3B322C">N</text>
          <circle cx="45" cy="17" r="3" fill="#6BCB77" />
        </svg>
      );

    // 17. 인터뷰 녹음기·카메라
    case 'interview_kit':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="20" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="11" y="19" width="42" height="30" rx="9" fill="#FAF8F2" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="11" y="19" width="42" height="10" rx="5" fill="#6BCB77" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="24" y="13" width="16" height="7" rx="3.5" fill="#FFD93D" stroke="#4D423A" strokeWidth="2" />
          <circle cx="32" cy="37" r="8.5" fill="#4DABF7" stroke="#4D423A" strokeWidth="2.5" />
          <circle cx="32" cy="37" r="4" fill="#FFFFFF" />
          <circle cx="45" cy="24" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    // 18. 굿즈 제작 샘플북
    case 'goods_samplebook':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="55" rx="19" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="12" y="16" width="24" height="32" rx="6" transform="rotate(-8 24 32)" fill="#FFD93D" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="26" y="15" width="26" height="34" rx="6" transform="rotate(6 39 32)" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2.5" />
          <circle cx="39" cy="27" r="5" fill="#6BCB77" />
          <line x1="33" y1="37" x2="45" y2="37" stroke="#4DABF7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="33" y1="42" x2="42" y2="42" stroke="#B6ADA5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // 19. 커뮤니티 운영 보드
    case 'community_board':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="56" rx="19" ry="4" fill="#3B322C" opacity="0.12" />
          <rect x="10" y="12" width="44" height="36" rx="9" fill="#E3B786" stroke="#4D423A" strokeWidth="2.5" />
          <rect x="14" y="16" width="36" height="28" rx="5" fill="#FFFDF9" />
          <rect x="18" y="20" width="12" height="10" rx="3" fill="#FFD93D" />
          <rect x="33" y="20" width="13" height="10" rx="3" fill="#6BCB77" />
          <rect x="22" y="33" width="20" height="7" rx="3.5" fill="#4DABF7" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="18" fill="#6BCB77" stroke="#4D423A" strokeWidth="2.5" />
        </svg>
      );
  }
};

export const PixelPlannerAvatar: React.FC<{
  plannerType: PlannerTypeId | null;
  level: number;
  size?: number;
}> = ({ plannerType, level, size = 84 }) => {
  const sweaterColor =
    plannerType === 'festival'
      ? '#4DABF7'
      : plannerType === 'local'
        ? '#6BCB77'
        : plannerType === 'digital'
          ? '#4DC0B5'
          : plannerType === 'archive'
            ? '#F6B93B'
            : '#6BCB77';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-label="문화기획자 캐릭터"
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="40" cy="73" rx="20" ry="4.5" fill="#3B322C" opacity="0.14" />

      {/* Cute Rounded Shoes */}
      <rect x="27" y="64" width="10" height="7" rx="3.5" fill="#6D584B" stroke="#4D423A" strokeWidth="2.2" />
      <rect x="43" y="64" width="10" height="7" rx="3.5" fill="#6D584B" stroke="#4D423A" strokeWidth="2.2" />

      {/* Plump Body / Cozy Sweater */}
      <rect x="23" y="42" width="34" height="24" rx="12" fill={sweaterColor} stroke="#4D423A" strokeWidth="2.5" />
      {/* Sweater Collar */}
      <path d="M32 42 Q40 48 48 42" fill="#FFFFFF" stroke="#4D423A" strokeWidth="2" />
      {/* Planner Lanyard Badge */}
      <rect x="37" y="48" width="6" height="8" rx="2" fill="#FFD93D" stroke="#4D423A" strokeWidth="1.8" />

      {/* Little Arms */}
      <ellipse cx="20" cy="52" rx="5" ry="7" transform="rotate(16 20 52)" fill={sweaterColor} stroke="#4D423A" strokeWidth="2.2" />
      <ellipse cx="60" cy="52" rx="5" ry="7" transform="rotate(-16 60 52)" fill={sweaterColor} stroke="#4D423A" strokeWidth="2.2" />

      {/* Round Head */}
      <circle cx="40" cy="27" r="17" fill="#FFE6D0" stroke="#4D423A" strokeWidth="2.5" />

      {/* Soft Hair / Beret */}
      <path
        d="M23 25 C23 14 31 9 40 9 C49 9 57 14 57 25 C52 21 46 19 40 19 C34 19 28 21 23 25 Z"
        fill="#5C493E"
        stroke="#4D423A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Level Leaf / Star Pin on Hair */}
      {level >= 2 && (
        <circle cx="50" cy="15" r="4.5" fill="#FFD93D" stroke="#4D423A" strokeWidth="1.8" />
      )}
      {level >= 3 && (
        <path
          d="M28 14 C25 9 32 7 34 12 Z"
          fill="#6BCB77"
          stroke="#4D423A"
          strokeWidth="1.8"
        />
      )}

      {/* Expressive Cute Eyes & Rosy Cheeks */}
      <circle cx="33.5" cy="28" r="2.3" fill="#3B322C" />
      <circle cx="46.5" cy="28" r="2.3" fill="#3B322C" />
      <circle cx="34.2" cy="27.2" r="0.8" fill="#FFFFFF" />
      <circle cx="47.2" cy="27.2" r="0.8" fill="#FFFFFF" />

      <ellipse cx="29" cy="31.5" rx="3" ry="1.8" fill="#FF9E9E" opacity="0.7" />
      <ellipse cx="51" cy="31.5" rx="3" ry="1.8" fill="#FF9E9E" opacity="0.7" />

      {/* Happy Smile */}
      <path d="M37 32.5 Q40 35.5 43 32.5" fill="none" stroke="#4D423A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const CreatorAvatar: React.FC<{ size?: number }> = ({ size = 112 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      aria-label="제작자 홍지윤 캐릭터"
    >
      {/* Cozy pastel backdrop circle */}
      <circle cx="48" cy="48" r="44" fill="#E9F8EB" stroke="#CBEBD0" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="3" fill="#FFD93D" opacity="0.8" />
      <circle cx="74" cy="28" r="2.2" fill="#4DABF7" opacity="0.7" />

      {/* Ground shadow */}
      <ellipse cx="48" cy="85" rx="22" ry="4" fill="#3B322C" opacity="0.12" />

      {/* Deep Forest Green Hoodie Body */}
      <path
        d="M24 83 C24 64 33 56 48 56 C63 56 72 64 72 83 Z"
        fill="#215340"
        stroke="#3B322C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Hoodie Collar / Hood Fold */}
      <path
        d="M32 58 Q48 68 64 58 Q61 52 48 52 Q35 52 32 58 Z"
        fill="#1A4233"
        stroke="#3B322C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* White tee peeking slightly inside */}
      <path d="M41 56 Q48 61 55 56" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />

      {/* Hoodie Drawstrings */}
      <path d="M43 60 L41 72" stroke="#16362A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 60 L55 72" stroke="#16362A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="41" cy="72.5" r="1.4" fill="#D5DFD9" />
      <circle cx="55" cy="72.5" r="1.4" fill="#D5DFD9" />

      {/* Subtle varsity lettering bar on hoodie chest */}
      <path
        d="M38 77 Q48 74 58 77"
        fill="none"
        stroke="#EAE2D3"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Ears */}
      <circle cx="28.5" cy="39" r="4.2" fill="#FFE2C8" stroke="#3B322C" strokeWidth="2.2" />
      <circle cx="67.5" cy="39" r="4.2" fill="#FFE2C8" stroke="#3B322C" strokeWidth="2.2" />

      {/* Neck */}
      <rect x="43" y="49" width="10" height="8" rx="3" fill="#FAD7BA" />

      {/* Round Face */}
      <circle cx="48" cy="37" r="19" fill="#FFE6D0" stroke="#3B322C" strokeWidth="2.5" />

      {/* Cute Eyes */}
      <circle cx="40.5" cy="38.5" r="2.1" fill="#2A2421" />
      <circle cx="55.5" cy="38.5" r="2.1" fill="#2A2421" />
      <circle cx="41.2" cy="37.8" r="0.7" fill="#FFFFFF" />
      <circle cx="56.2" cy="37.8" r="0.7" fill="#FFFFFF" />

      {/* Soft Rosy Cheeks */}
      <ellipse cx="35.5" cy="43" rx="3.2" ry="1.8" fill="#FF9E9E" opacity="0.65" />
      <ellipse cx="60.5" cy="43" rx="3.2" ry="1.8" fill="#FF9E9E" opacity="0.65" />

      {/* Nose & Gentle Smile */}
      <path d="M47 41.5 Q48 42.8 49 41.5" fill="none" stroke="#D19A7C" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M44.5 46 Q48 48.8 51.5 46" fill="none" stroke="#3B322C" strokeWidth="1.9" strokeLinecap="round" />

      {/* Fluffy Short Black Hair with Bangs */}
      <path
        d="M27 36 C25 22 34 12 48 12 C62 12 71 22 69 36 C67 31 64 28 60 28 C58 31 54 32 51 29 C49 32 45 32 42 29 C38 32 34 31 32 28 C29 29 28 32 27 36 Z"
        fill="#242120"
        stroke="#242120"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Top hair parting / fluffy crown highlight */}
      <path
        d="M36 19 Q42 15 48 18 Q54 15 60 19"
        fill="none"
        stroke="#46413E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Thin Round Wire Glasses */}
      <circle
        cx="40.5"
        cy="38.5"
        r="6.8"
        fill="#FFFFFF"
        fillOpacity="0.18"
        stroke="#5A524C"
        strokeWidth="1.4"
      />
      <circle
        cx="55.5"
        cy="38.5"
        r="6.8"
        fill="#FFFFFF"
        fillOpacity="0.18"
        stroke="#5A524C"
        strokeWidth="1.4"
      />
      {/* Glasses bridge & temples */}
      <path d="M47.3 38.2 Q48 36.8 48.7 38.2" fill="none" stroke="#5A524C" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="29.5" y1="37" x2="33.7" y2="38" stroke="#5A524C" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="62.3" y1="38" x2="66.5" y2="37" stroke="#5A524C" strokeWidth="1.3" strokeLinecap="round" />
      {/* Subtle lens reflection */}
      <line x1="37" y1="35" x2="39" y2="33.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
      <line x1="52" y1="35" x2="54" y2="33.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
};

