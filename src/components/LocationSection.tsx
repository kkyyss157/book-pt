import React, { useState } from 'react';
import { LANDMARKS, LandmarkCategory, LandmarkItem } from '../data/projectData';

const CATEGORY_TABS: { id: LandmarkCategory; label: string }[] = [
  { id: 'all', label: '전체 보기' },
  { id: 'transit', label: '교통 인프라' },
  { id: 'nature', label: '자연 · 조망' },
  { id: 'life', label: '생활 · 개발호재' },
];

export const LocationSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<LandmarkCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(LANDMARKS[0].id);

  const visibleLandmarks =
    activeCategory === 'all'
      ? LANDMARKS
      : LANDMARKS.filter((item) => item.category === activeCategory);

  const activeLandmark: LandmarkItem =
    visibleLandmarks.find((item) => item.id === selectedId) ?? visibleLandmarks[0];

  const handleCategoryChange = (cat: LandmarkCategory) => {
    setActiveCategory(cat);
    const nextList = cat === 'all' ? LANDMARKS : LANDMARKS.filter((item) => item.category === cat);
    if (nextList.length > 0 && !nextList.some((i) => i.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="location" className="py-16 lg:py-24 bg-[#0F1724] border-y border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D8C194] mb-2">
              LOCATION ENVIRONMENT
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white text-balance">
              청라국제도시와 북청라를 잇는 핵심 입지
            </h2>
          </div>

          {/* Interactive Category Segmented Control */}
          <div
            role="tablist"
            aria-label="입지 환경 카테고리 필터"
            className="w-full sm:w-auto grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-[#141E2E] border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-1.5 sm:px-3.5 py-2 text-[11px] sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 text-center cursor-pointer ${
                    isActive
                      ? 'bg-[#D8C194] text-[#0B111A] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Architectural Site & Transit Map */}
          <div className="lg:col-span-7 flex flex-col bg-[#0D1520] rounded-lg overflow-hidden border border-[#1E293B]">
            <div className="relative w-full aspect-[4/3] bg-[#0F1926]">
              <svg
                viewBox="0 0 800 600"
                className="w-full h-full"
                role="img"
                aria-label="북청라 푸르지오 트레시엘 광역 입지 및 주요 시설 안내도"
              >
                {/* Subtle Architectural Grid */}
                <defs>
                  <pattern id="locGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#locGrid)" />

                {/* Gongchon Stream & Waterfront */}
                <path
                  d="M 0 185 Q 240 165, 420 140 T 800 105"
                  fill="none"
                  stroke="#1E3A5F"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 0 185 Q 240 165, 420 140 T 800 105"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <text x="580" y="110" fill="#7DD3FC" fontSize="11" opacity="0.7">
                  공촌천 · 아라뱃길 수변축
                </text>

                {/* Yeonhui Park Zone */}
                <ellipse
                  cx="555"
                  cy="365"
                  rx="115"
                  ry="75"
                  fill="#14332B"
                  fillOpacity="0.65"
                  stroke="#34D399"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
                <text x="515" y="405" fill="#6EE7B7" fontSize="12" opacity="0.8">
                  연희공원 녹지축
                </text>

                {/* Highway & Major Roads */}
                <path
                  d="M 60 60 L 580 150 L 760 220"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="6"
                />
                <text x="415" y="95" fill="#94A3B8" fontSize="11">
                  인천국제공항고속도로 (청라IC)
                </text>

                {/* Airport Railroad & Line 7 Extension */}
                <path
                  d="M 110 210 Q 240 205, 410 245 T 740 315"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2.5"
                  strokeOpacity="0.55"
                />
                <path
                  d="M 150 470 Q 280 410, 410 395 T 730 430"
                  fill="none"
                  stroke="#D8C194"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                  strokeOpacity="0.75"
                />
                <text x="520" y="450" fill="#D8C194" fontSize="11" opacity="0.85">
                  서울 7호선 청라 연장선(예정)
                </text>

                {/* District Labels */}
                <text x="145" y="395" fill="rgba(255,255,255,0.22)" fontSize="20" fontWeight="700">
                  청라국제도시
                </text>
                <text x="440" y="255" fill="rgba(255,255,255,0.22)" fontSize="18" fontWeight="700">
                  경서3구역
                </text>

                {/* Site Center: 북청라 푸르지오 트레시엘 */}
                <g transform="translate(410, 295)">
                  <circle r="38" fill="#D8C194" fillOpacity="0.14" />
                  <circle r="22" fill="#D8C194" fillOpacity="0.28" stroke="#D8C194" strokeWidth="1.5" />
                  <rect x="-78" y="-44" width="156" height="24" rx="4" fill="#D8C194" />
                  <text
                    x="0"
                    y="-28"
                    textAnchor="middle"
                    fill="#0D1520"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    북청라 푸르지오 트레시엘
                  </text>
                  <circle r="6" fill="#FFFFFF" stroke="#0D1520" strokeWidth="2.5" />
                </g>

                {/* Landmark Interactive Pins */}
                {visibleLandmarks.map((item) => {
                  const cx = (item.x / 100) * 800;
                  const cy = (item.y / 100) * 600;
                  const isSelected = activeLandmark?.id === item.id;
                  return (
                    <g
                      key={item.id}
                      transform={`translate(${cx}, ${cy})`}
                      onClick={() => setSelectedId(item.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${item.name} 위치 선택`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(item.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          r="18"
                          fill="none"
                          stroke="#D8C194"
                          strokeWidth="1.5"
                          strokeOpacity="0.8"
                        />
                      )}
                      <circle
                        r={isSelected ? '9' : '7'}
                        fill={isSelected ? '#D8C194' : '#1E293B'}
                        stroke={isSelected ? '#FFFFFF' : '#94A3B8'}
                        strokeWidth="2"
                      />
                      <rect
                        x="-68"
                        y="13"
                        width="136"
                        height="22"
                        rx="4"
                        fill={isSelected ? '#FFFFFF' : '#0B121C'}
                        fillOpacity={isSelected ? '0.96' : '0.82'}
                        stroke={isSelected ? '#D8C194' : 'rgba(255,255,255,0.18)'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="28"
                        textAnchor="middle"
                        fill={isSelected ? '#0D1520' : '#E2E8F0'}
                        fontSize="10.5"
                        fontWeight={isSelected ? '700' : '500'}
                      >
                        {item.name.split(' (')[0].slice(0, 14)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Landmark Detail Strip */}
            {activeLandmark && (
              <div className="p-5 bg-[#0B121C] border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#D8C194] font-medium">
                    <span>{activeLandmark.categoryLabel}</span>
                    <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeLandmark.distance}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-0.5">{activeLandmark.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {activeLandmark.description}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Synchronized Landmark Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[540px] overflow-y-auto pr-1">
            {visibleLandmarks.map((item) => {
              const isSelected = activeLandmark?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left w-full p-4 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A273B] text-white border-[#D8C194]'
                      : 'bg-[#141E2E] text-slate-100 border-white/10 hover:border-[#D8C194]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="text-[#D8C194] font-medium">
                      {item.categoryLabel}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {item.distance}
                    </span>
                  </div>
                  <div className="text-sm sm:text-[15px] font-bold text-white">{item.name}</div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
