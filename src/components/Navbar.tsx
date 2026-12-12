import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

const NAV_LINKS = [
  { href: '#overview', label: '사업개요' },
  { href: '#premium', label: '프리미엄' },
  { href: '#location', label: '입지환경' },
  { href: '#floorplan', label: '평면안내' },
  { href: '#community', label: '커뮤니티' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F2EDE4]/95 backdrop-blur-md border-b border-[#D8D0C2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B6B3B]"
        >
          {PROJECT_INFO.brand}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 text-[15px] font-medium text-[#44403C]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1C1917] transition-colors after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#8B6B3B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B6B3B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservation"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2B24]"
          >
            방문예약 신청
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1C1917] hover:bg-black/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-[#D8D0C2] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-base font-medium text-[#1C1917] border-b border-[#E5DEC9] last:border-b-0 hover:text-[#8B6B3B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={handleLinkClick}
              className="mt-3 inline-flex items-center justify-center py-3 px-4 text-sm font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] rounded-md"
            >
              방문예약 신청
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
