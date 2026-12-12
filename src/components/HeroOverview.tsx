import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { HERO_KPI_ITEMS, IMAGES, OVERVIEW_TABLE, PROJECT_INFO } from '../data/projectData';
import { ResilientImage } from './ResilientImage';

export const HeroOverview: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        id="top"
        className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-end bg-[#1C1B18] overflow-hidden"
      >
        <ResilientImage
          src={IMAGES.hero}
          alt="북청라 푸르지오 트레시엘 최고 49층 6개동 투시도"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle={PROJECT_INFO.brand}
        />

        {/* Measured Warm Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161411]/90 via-[#161411]/45 to-[#161411]/20"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-8 pt-20 pb-12 lg:pb-16">
          <div className="max-w-5xl text-center sm:text-left">
            <p className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.04em] text-[#E4CFA3] mb-3">
              <span className="whitespace-nowrap">인천 서구 경서3구역</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">지하 4층 ~ 지상 49층 6개동</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="tabular-nums whitespace-nowrap">총 1,522실</span>
            </p>

            <p className="text-sm sm:text-xl font-medium text-[#EFECE6] mb-2">
              청라의 하늘을 여는 49층 하이엔드 랜드마크
            </p>

            <h1 className="font-serif text-[clamp(2.1rem,8.8vw,3rem)] sm:text-[clamp(2.75rem,5.2vw,4.5rem)] font-bold leading-[1.15] tracking-tight text-white">
              <span className="inline-block whitespace-nowrap">북청라 푸르지오</span>
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>
              <span className="inline-block whitespace-nowrap">트레시엘</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#EFECE6] max-w-xl mx-auto sm:mx-0">
              전 세대 전용 83㎡ 아파트형 3Room 설계와 연희공원·청라국제도시의 완성된 인프라를 누리는 브랜드 대단지입니다.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-4">
              <a
                href="#reservation"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-[13px] sm:text-base font-semibold text-[#171512] bg-[#D8C194] hover:bg-[#E4D1AA] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>모델하우스 방문예약</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:${PROJECT_INFO.phone}`}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-3 sm:py-3.5 text-[13px] sm:text-base font-medium text-white border border-white/35 bg-black/25 hover:bg-black/45 backdrop-blur-sm rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D8C194]" />
                <span>대표문의 {PROJECT_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column Architectural KPI Strip */}
      <div className="bg-[#1C1B18] border-t border-white/10 text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_KPI_ITEMS.map((item) => (
              <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="text-xs font-medium text-[#D8C194] mb-1">{item.label}</div>
                <div className="text-sm sm:text-[15px] font-semibold text-white tabular-nums">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section: 사업개요 (Project Architectural Overview) */}
      <section id="overview" className="py-16 lg:py-24 bg-[#EAE3D5] border-y border-[#D5CCBC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 text-center lg:text-left">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
                PROJECT OVERVIEW
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] leading-snug text-balance">
                서북부 스카이라인을 바꾸는
                <br />
                1,522실 대단지의 스케일
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#44403C]">
                경서3구역 25블록에 들어서는 북청라 푸르지오 트레시엘은 6개동 최고 49층 규모로, 아파트급 주거 쾌적성을 갖춘 전용 83㎡ 단일 평형 브랜드 주거단지입니다.
              </p>
              <div className="mt-7 pt-6 border-t border-[#CFC6B6] grid grid-cols-3 divide-x divide-[#CFC6B6] text-center">
                <div className="px-2 sm:px-4">
                  <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">
                    최고 층수
                  </div>
                  <div className="font-serif text-lg sm:text-2xl font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                    49F
                  </div>
                </div>
                <div className="px-2 sm:px-4">
                  <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">
                    총 공급실수
                  </div>
                  <div className="font-serif text-lg sm:text-2xl font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                    1,522실
                  </div>
                </div>
                <div className="px-2 sm:px-4">
                  <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">
                    전용면적
                  </div>
                  <div className="font-serif text-lg sm:text-2xl font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                    83㎡ 단일
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#D5CCBC] rounded-lg overflow-hidden bg-[#FCFBF8]">
                <dl className="divide-y divide-[#E6DFD2]">
                  {OVERVIEW_TABLE.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 px-5 py-4 gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-3 text-xs sm:text-sm font-semibold text-[#8B6B3B]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-9 text-sm sm:text-[15px] text-[#1C1917] tabular-nums">
                        <div className="font-medium">{row.value}</div>
                        {row.subValue && (
                          <div className="mt-0.5 text-[12.5px] sm:text-[14px] text-[#57534E]">
                            {row.subValue}
                          </div>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
