import React from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="bg-[#1C1B18] text-[#B8B2A6] border-t border-[#2E2C27] pb-20 md:pb-10 pt-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-white/10">
            <div>
              <div className="font-serif text-lg font-bold text-white">{PROJECT_INFO.brand}</div>
              <p className="mt-2 text-xs sm:text-sm text-[#C7C0B4]">
                현장 위치: {PROJECT_INFO.address}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#C7C0B4]">
                홍보관 안내: {PROJECT_INFO.modelHouseAddress}
              </p>
            </div>

            <div className="md:text-right">
              <div className="text-xs text-[#D8C194] font-medium">분양 문의 대표전화</div>
              <a
                href={`tel:${PROJECT_INFO.phone}`}
                className="font-serif text-2xl font-bold text-white hover:text-[#D8C194] transition-colors tabular-nums"
              >
                {PROJECT_INFO.phone}
              </a>
              <p className="mt-1 text-xs text-[#C7C0B4]">{PROJECT_INFO.hours}</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9C9588] leading-relaxed">
            <p>
              ※ 본 홈페이지에 사용된 투시도, 평면도 및 입지 안내도는 소비자의 이해를 돕기 위해 제작된 것으로 인허가 과정 및 실제 시공 시 일부 변경될 수 있습니다.
            </p>
            <p className="whitespace-nowrap shrink-0 tabular-nums">
              © 2026 {PROJECT_INFO.brand}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile-Only Bottom Action Bar (56px height, <15% viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#1C1B18] border-t border-white/15 grid grid-cols-2">
        <a
          href={`tel:${PROJECT_INFO.phone}`}
          className="flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-white border-r border-white/15 tabular-nums whitespace-nowrap active:bg-white/10"
        >
          <Phone className="w-4 h-4 text-[#D8C194] shrink-0" />
          <span>전화상담 {PROJECT_INFO.phone}</span>
        </a>
        <a
          href="#reservation"
          className="flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-[#171512] bg-[#D8C194] whitespace-nowrap active:bg-[#C6AC7A]"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" />
          <span>방문예약 신청</span>
        </a>
      </div>
    </>
  );
};
