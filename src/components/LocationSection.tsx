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
    <section id="location" className="py-16 lg:py-24 bg-[#EAE3D5] border-y border-[#D5CCBC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
              LOCATION ENVIRONMENT
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] text-balance">
              청라국제도시와 북청라를 잇는 핵심 입지
            </h2>
          </div>

          {/* Interactive Category Segmented Control */}
          <div
            role="tablist"
            aria-label="입지 환경 카테고리 필터"
            className="w-full sm:w-auto grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-[#DDD5C5] border border-[#CFC6B6] rounded-lg self-start lg:self-auto"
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
                      ? 'bg-[#1E2B24] text-[#FAF7F2] font-semibold'
                      : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white/50'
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
          <div className="lg:col-span-7 flex flex-col bg-[#FAF7F2] rounded-lg overflow-hidden border border-[#CFC6B6]">
            <div className="relative w-full aspect-[4/3] bg-[#F7F3EA]">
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
                      stroke="rgba(28,25,23,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#locGrid)" />

                {/* Gongchon Stream & Waterfront */}
                <path
                  d="M 0 185 Q 240 165, 420 140 T 800 105"
                  fill="none"
                  stroke="#C9DCD6"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 0 185 Q 240 165, 420 140 T 800 105"
                  fill="none"
                  stroke="#6A9B90"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <text x="580" y="110" fill="#467268" fontSize="11" fontWeight="600">
                  공촌천 · 아라뱃길 수변축
                </text>

                {/* Yeonhui Park Zone */}
                <ellipse
                  cx="555"
                  cy="365"
                  rx="115"
                  ry="75"
                  fill="#D6E4D1"
                  fillOpacity="0.85"
                  stroke="#688E62"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                <text x="515" y="405" fill="#2F5432" fontSize="12" fontWeight="600">
                  연희공원 녹지축
                </text>

                {/* Highway & Major Roads */}
                <path
                  d="M 60 60 L 580 150 L 760 220"
                  fill="none"
                  stroke="#BDB4A4"
                  strokeWidth="6"
                />
                <text x="415" y="95" fill="#57534E" fontSize="11" fontWeight="500">
                  인천국제공항고속도로 (청라IC)
                </text>

                {/* Airport Railroad & Line 7 Extension */}
                <path
                  d="M 110 210 Q 240 205, 410 245 T 740 315"
                  fill="none"
                  stroke="#4B6E5B"
                  strokeWidth="2.5"
                  strokeOpacity="0.7"
                />
                <path
                  d="M 150 470 Q 280 410, 410 395 T 730 430"
                  fill="none"
                  stroke="#9E7B42"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                  strokeOpacity="0.85"
                />
                <text x="520" y="450" fill="#8B6B3B" fontSize="11" fontWeight="600">
                  서울 7호선 청라 연장선(예정)
                </text>

                {/* District Labels */}
                <text x="145" y="395" fill="rgba(28,25,23,0.16)" fontSize="20" fontWeight="700">
                  청라국제도시
                </text>
                <text x="440" y="255" fill="rgba(28,25,23,0.16)" fontSize="18" fontWeight="700">
                  경서3구역
                </text>

                {/* Site Center: 북청라 푸르지오 트레시엘 */}
                <g transform="translate(410, 295)">
                  <circle r="38" fill="#8B6B3B" fillOpacity="0.14" />
                  <circle r="22" fill="#8B6B3B" fillOpacity="0.24" stroke="#8B6B3B" strokeWidth="1.5" />
                  <rect x="-78" y="-44" width="156" height="24" rx="4" fill="#1E2B24" />
                  <text
                    x="0"
                    y="-28"
                    textAnchor="middle"
                    fill="#FAF7F2"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    북청라 푸르지오 트레시엘
                  </text>
                  <circle r="6" fill="#D8C194" stroke="#1E2B24" strokeWidth="2.5" />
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
                          stroke="#8B6B3B"
                          strokeWidth="1.5"
                          strokeOpacity="0.85"
                        />
                      )}
                      <circle
                        r={isSelected ? '9' : '7'}
                        fill={isSelected ? '#8B6B3B' : '#FAF7F2'}
                        stroke={isSelected ? '#1C1917' : '#57534E'}
                        strokeWidth="2"
                      />
                      <rect
                        x="-68"
                        y="13"
                        width="136"
                        height="22"
                        rx="4"
                        fill={isSelected ? '#1E2B24' : '#FCFBF8'}
                        fillOpacity="0.96"
                        stroke={isSelected ? '#1E2B24' : '#CFC6B6'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="28"
                        textAnchor="middle"
                        fill={isSelected ? '#FAF7F2' : '#1C1917'}
                        fontSize="10.5"
                        fontWeight={isSelected ? '700' : '600'}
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
              <div className="p-5 bg-[#1C1B18] border-t border-[#2E2C27] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#D8C194] font-medium">
                    <span>{activeLandmark.categoryLabel}</span>
                    <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeLandmark.distance}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-0.5">{activeLandmark.name}</h3>
                  <p className="text-xs sm:text-sm text-[#D6D0C4] mt-1">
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
                      ? 'bg-[#1E2B24] text-white border-[#1E2B24]'
                      : 'bg-[#FCFBF8] text-[#1C1917] border-[#D5CCBC] hover:border-[#8B6B3B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className={isSelected ? 'text-[#D8C194] font-medium' : 'text-[#8B6B3B] font-semibold'}>
                      {item.categoryLabel}
                    </span>
                    <span className={`tabular-nums ${isSelected ? 'text-[#C7C0B4]' : 'text-[#6B6359]'}`}>
                      {item.distance}
                    </span>
                  </div>
                  <div className={`text-sm sm:text-[15px] font-bold ${isSelected ? 'text-white' : 'text-[#1C1917]'}`}>
                    {item.name}
                  </div>
                  <p className={`mt-1 text-xs sm:text-sm leading-relaxed ${isSelected ? 'text-[#D6D0C4]' : 'text-[#44403C]'}`}>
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
