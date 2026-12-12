import React from 'react';
import { COMMUNITY_SPACES, IMAGES } from '../data/projectData';
import { ResilientImage } from './ResilientImage';

export const CommunitySection: React.FC = () => {
  return (
    <section id="community" className="py-16 lg:py-24 bg-[#EAE3D5] border-t border-[#D5CCBC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
                RESIDENTS COMMUNITY
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] leading-snug text-balance">
                대단지 품격을 완성하는
                <br />
                입주민 전용 하이엔드 커뮤니티
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#44403C]">
                1,522실 대단지에 걸맞은 규모로 피트니스, 실내 골프연습장, 공유오피스 및 세대별 라운지를 단지 내 원스톱으로 설계했습니다.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMMUNITY_SPACES.map((space, idx) => (
                <div
                  key={space.title}
                  className="p-4 sm:p-5 bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg"
                >
                  <div className="text-xs font-semibold text-[#8B6B3B] tabular-nums mb-1">
                    ZONE 0{idx + 1}
                  </div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#1C1917]">{space.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#44403C]">
                    {space.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col bg-[#FCFBF8] rounded-lg overflow-hidden border border-[#D5CCBC]">
            <div className="relative flex-1 min-h-[300px] lg:min-h-[420px]">
              <ResilientImage
                src={IMAGES.community}
                alt="북청라 푸르지오 트레시엘 입주민 전용 커뮤니티 라운지"
                className="w-full h-full object-cover"
                fallbackTitle="입주민 전용 커뮤니티 라운지"
              />
            </div>
            <div className="px-5 sm:px-6 py-4 bg-[#1C1B18] text-[#E6E1D6] text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 border-t border-[#2E2C27]">
              <span>남향 위주 6개동 동간거리 확보 및 지하 주차장 직통 연결</span>
              <span className="text-[#D8C194] font-medium whitespace-nowrap shrink-0">
                1,522실 대단지 설계
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
