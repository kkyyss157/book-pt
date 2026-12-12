import React from 'react';
import { IMAGES, PREMIUM_POINTS } from '../data/projectData';
import { ResilientImage } from './ResilientImage';

export const PremiumBento: React.FC = () => {
  return (
    <section id="premium" className="py-16 lg:py-24 bg-[#F2EDE4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
              PREMIUM 6
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] text-balance">
              북청라 푸르지오 트레시엘만의 6가지 핵심 가치
            </h2>
          </div>
          <p className="text-sm text-[#44403C] max-w-md">
            초고층 스카이라인과 청라국제도시의 미래 비전, 실거주 중심 평면 설계가 하나로 결합되었습니다.
          </p>
        </div>

        {/* Asymmetric Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Courtyard Visual */}
          <div className="lg:col-span-5 flex flex-col bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg overflow-hidden">
            <div className="relative h-64 lg:h-80 w-full">
              <ResilientImage
                src={IMAGES.courtyard}
                alt="북청라 푸르지오 트레시엘 중앙 수변 조경 광장"
                className="w-full h-full object-cover"
                fallbackTitle="단지 내 중앙 수변 조경"
              />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#8B6B3B] mb-2">
                  LANDSCAPE · 지상에 차가 없는 공원형 단지
                </p>
                <h3 className="font-serif text-[clamp(1rem,4.5vw,1.25rem)] font-bold text-[#1C1917] whitespace-nowrap">
                  자연과 어우러진 중앙 수변 광장
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                  남향 위주 동 배치로 일조권을 확보하고, 단지 중앙의 수경 시설과 소나무 조경 산책로를 통해 사계절 여유로운 주거 환경을 제공합니다.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6DFD2] flex items-center justify-between gap-2 text-[11.5px] sm:text-xs text-[#6B6359] tabular-nums">
                <span className="whitespace-nowrap">남향 위주 6개동 배치</span>
                <span className="whitespace-nowrap">친환경 수변 조경 특화</span>
              </div>
            </div>
          </div>

          {/* 6 Numbered Editorial Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PREMIUM_POINTS.map((point) => (
              <div
                key={point.index}
                className="bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg p-5 sm:p-6 flex flex-col justify-between hover:border-[#8B6B3B] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-serif text-xl font-bold text-[#8B6B3B] tabular-nums">
                      {point.index}.
                    </span>
                    <span className="text-xs font-medium text-[#6B6359] tabular-nums">
                      {point.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#1C1917] leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    {point.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
