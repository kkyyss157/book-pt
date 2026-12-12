import React, { useState } from 'react';
import { IMAGES, UNIT_TYPES, UnitTypeSpec } from '../data/projectData';
import { ResilientImage } from './ResilientImage';

type InteriorView = 'living' | 'master';

const FloorPlanBlueprint: React.FC<{
  unit: UnitTypeSpec;
  activeRoomId: string;
  onSelectRoom: (id: string) => void;
}> = ({ unit, activeRoomId, onSelectRoom }) => {
  const isTower = unit.id === '83B';

  const getRoomFill = (id: string) =>
    activeRoomId === id ? 'rgba(139, 107, 59, 0.20)' : '#FAF8F3';
  const getRoomStroke = (id: string) => (activeRoomId === id ? '#8B6B3B' : '#BDB4A4');

  if (isTower) {
    // 83㎡ B 타워형 2면 개방 구조 SVG 도면
    return (
      <svg
        viewBox="0 0 520 380"
        className="w-full h-auto bg-[#F4EFE6] rounded-md border border-[#D5CCBC]"
        role="img"
        aria-label={`${unit.title} 평면 구조도`}
      >
        {/* Outer Structural Envelope */}
        <rect x="40" y="30" width="440" height="320" fill="#FAF8F3" stroke="#78716C" strokeWidth="3" />

        {/* Living Room (Corner 2-way panoramic) */}
        <g
          onClick={() => onSelectRoom('living')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
        >
          <rect
            x="40"
            y="30"
            width="235"
            height="175"
            fill={getRoomFill('living')}
            stroke={getRoomStroke('living')}
            strokeWidth="2"
          />
          <text x="157" y="110" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
            이면개방 거실
          </text>
          <text x="157" y="130" textAnchor="middle" fill="#57534E" fontSize="11">
            4.6m × 4.5m
          </text>
          {/* Panoramic Windows */}
          <line x1="40" y1="50" x2="40" y2="180" stroke="#6A9B90" strokeWidth="5" />
          <line x1="65" y1="30" x2="255" y2="30" stroke="#6A9B90" strokeWidth="5" />
        </g>

        {/* Kitchen / Dining */}
        <g
          onClick={() => onSelectRoom('kitchen')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
        >
          <rect
            x="275"
            y="30"
            width="205"
            height="135"
            fill={getRoomFill('kitchen')}
            stroke={getRoomStroke('kitchen')}
            strokeWidth="2"
          />
          <rect x="315" y="88" width="90" height="24" rx="2" fill="#E8E1D3" stroke="#A8A092" />
          <text x="377" y="70" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
            오픈 다이닝 · 주방
          </text>
          <text x="377" y="132" textAnchor="middle" fill="#57534E" fontSize="11">
            다용도실 연계
          </text>
        </g>

        {/* Master Bedroom + Dressing Room */}
        <g
          onClick={() => onSelectRoom('master')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
        >
          <rect
            x="40"
            y="205"
            width="200"
            height="145"
            fill={getRoomFill('master')}
            stroke={getRoomStroke('master')}
            strokeWidth="2"
          />
          <rect x="175" y="205" width="65" height="90" fill="#EFEAE0" stroke="#BDB4A4" />
          <text x="108" y="275" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
            안방
          </text>
          <text x="207" y="254" textAnchor="middle" fill="#44403C" fontSize="10.5">
            드레스룸
          </text>
          <text x="207" y="324" textAnchor="middle" fill="#57534E" fontSize="10.5">
            부부욕실
          </text>
        </g>

        {/* Bedroom 2 */}
        <g
          onClick={() => onSelectRoom('bed2')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
        >
          <rect
            x="240"
            y="225"
            width="120"
            height="125"
            fill={getRoomFill('bed2')}
            stroke={getRoomStroke('bed2')}
            strokeWidth="2"
          />
          <text x="300" y="285" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
            침실 2
          </text>
          <text x="300" y="303" textAnchor="middle" fill="#57534E" fontSize="10.5">
            3.1m × 3.2m
          </text>
        </g>

        {/* Bedroom 3 */}
        <g
          onClick={() => onSelectRoom('bed3')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
        >
          <rect
            x="360"
            y="225"
            width="120"
            height="125"
            fill={getRoomFill('bed3')}
            stroke={getRoomStroke('bed3')}
            strokeWidth="2"
          />
          <text x="420" y="285" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
            침실 3
          </text>
          <text x="420" y="303" textAnchor="middle" fill="#57534E" fontSize="10.5">
            2.9m × 3.1m
          </text>
        </g>

        {/* Entrance & Common Bath */}
        <rect x="275" y="165" width="110" height="60" fill="#EFEAE0" stroke="#BDB4A4" strokeWidth="1.5" />
        <text x="330" y="199" textAnchor="middle" fill="#44403C" fontSize="11">
          공용욕실 · 복도
        </text>
        <rect x="385" y="165" width="95" height="60" fill="#EFEAE0" stroke="#BDB4A4" strokeWidth="1.5" />
        <text x="432" y="199" textAnchor="middle" fill="#44403C" fontSize="11">
          현관 · 팬트리
        </text>
      </svg>
    );
  }

  // 83㎡ A1 / A2 4Bay 판상형 구조 SVG 도면
  return (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto bg-[#F4EFE6] rounded-md border border-[#D5CCBC]"
      role="img"
      aria-label={`${unit.title} 4Bay 판상형 평면 구조도`}
    >
      {/* Outer Structural Envelope */}
      <rect x="30" y="40" width="460" height="300" fill="#FAF8F3" stroke="#78716C" strokeWidth="3" />

      {/* Bay 1: Master Bedroom */}
      <g
        onClick={() => onSelectRoom('master')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
      >
        <rect
          x="30"
          y="165"
          width="125"
          height="175"
          fill={getRoomFill('master')}
          stroke={getRoomStroke('master')}
          strokeWidth="2"
        />
        <rect
          x="30"
          y="40"
          width="125"
          height="125"
          fill={getRoomFill('master')}
          stroke={getRoomStroke('master')}
          strokeWidth="1.5"
        />
        <text x="92" y="255" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
          안방
        </text>
        <text x="92" y="275" textAnchor="middle" fill="#57534E" fontSize="10.5">
          {unit.id === '83A1' ? '3.6m × 3.9m' : '3.5m × 3.8m'}
        </text>
        <text x="92" y="95" textAnchor="middle" fill="#44403C" fontSize="11" fontWeight="600">
          드레스룸
        </text>
        <text x="92" y="118" textAnchor="middle" fill="#57534E" fontSize="10.5">
          부부욕실
        </text>
        <line x1="48" y1="340" x2="136" y2="340" stroke="#6A9B90" strokeWidth="5" />
      </g>

      {/* Bay 2: Living Room */}
      <g
        onClick={() => onSelectRoom('living')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
      >
        <rect
          x="155"
          y="175"
          width="135"
          height="165"
          fill={getRoomFill('living')}
          stroke={getRoomStroke('living')}
          strokeWidth="2"
        />
        <text x="222" y="254" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
          거실
        </text>
        <text x="222" y="273" textAnchor="middle" fill="#57534E" fontSize="10.5">
          {unit.id === '83A1' ? '4.5m × 4.2m' : '4.4m × 4.1m'}
        </text>
        <line x1="170" y1="340" x2="275" y2="340" stroke="#6A9B90" strokeWidth="5" />
      </g>

      {/* Kitchen / Dining (Cross-ventilation aligned behind Living Room) */}
      <g
        onClick={() => onSelectRoom('kitchen')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
      >
        <rect
          x="155"
          y="40"
          width="135"
          height="135"
          fill={getRoomFill('kitchen')}
          stroke={getRoomStroke('kitchen')}
          strokeWidth="2"
        />
        <rect x="180" y="98" width="84" height="22" rx="2" fill="#E8E1D3" stroke="#A8A092" />
        <text x="222" y="76" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
          주방 · 식당
        </text>
        <text x="222" y="148" textAnchor="middle" fill="#57534E" fontSize="10.5">
          맞통풍 구조 · 다용도실
        </text>
        <line x1="175" y1="40" x2="265" y2="40" stroke="#6A9B90" strokeWidth="4" />
      </g>

      {/* Bay 3: Bedroom 2 */}
      <g
        onClick={() => onSelectRoom('bed2')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
      >
        <rect
          x="290"
          y="185"
          width="100"
          height="155"
          fill={getRoomFill('bed2')}
          stroke={getRoomStroke('bed2')}
          strokeWidth="2"
        />
        <text x="340" y="260" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
          침실 2
        </text>
        <text x="340" y="278" textAnchor="middle" fill="#57534E" fontSize="10.5">
          3.0m × 3.3m
        </text>
        <line x1="305" y1="340" x2="375" y2="340" stroke="#6A9B90" strokeWidth="5" />
      </g>

      {/* Bay 4: Bedroom 3 */}
      <g
        onClick={() => onSelectRoom('bed3')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
      >
        <rect
          x="390"
          y="185"
          width="100"
          height="155"
          fill={getRoomFill('bed3')}
          stroke={getRoomStroke('bed3')}
          strokeWidth="2"
        />
        <text x="440" y="260" textAnchor="middle" fill="#1C1917" fontSize="13" fontWeight="700">
          침실 3
        </text>
        <text x="440" y="278" textAnchor="middle" fill="#57534E" fontSize="10.5">
          2.9m × 3.2m
        </text>
        <line x1="405" y1="340" x2="475" y2="340" stroke="#6A9B90" strokeWidth="5" />
      </g>

      {/* Common Bathroom & Entrance Hall */}
      <rect x="290" y="40" width="95" height="145" fill="#EFEAE0" stroke="#BDB4A4" strokeWidth="1.5" />
      <text x="337" y="108" textAnchor="middle" fill="#44403C" fontSize="11">
        공용욕실
      </text>
      <text x="337" y="128" textAnchor="middle" fill="#57534E" fontSize="10">
        복도 팬트리
      </text>
      <rect x="385" y="40" width="105" height="145" fill="#EFEAE0" stroke="#BDB4A4" strokeWidth="1.5" />
      <text x="437" y="108" textAnchor="middle" fill="#44403C" fontSize="11">
        현관 · 신발장
      </text>
      <text x="437" y="128" textAnchor="middle" fill="#57534E" fontSize="10">
        중문 옵션
      </text>

      {/* South Orientation Indicator */}
      <text x="260" y="366" textAnchor="middle" fill="#8B6B3B" fontSize="11" fontWeight="700">
        ▲ SOUTH (채광 및 통풍 기준 방향)
      </text>
    </svg>
  );
};

export const FloorPlanSection: React.FC = () => {
  const [selectedUnitId, setSelectedUnitId] = useState<UnitTypeSpec['id']>('83A1');
  const [activeRoomId, setActiveRoomId] = useState<string>('living');
  const [interiorView, setInteriorView] = useState<InteriorView>('living');

  const activeUnit = UNIT_TYPES.find((u) => u.id === selectedUnitId) ?? UNIT_TYPES[0];
  const activeRoom =
    activeUnit.roomSpecs.find((r) => r.id === activeRoomId) ?? activeUnit.roomSpecs[0];

  const handleSelectUnit = (id: UnitTypeSpec['id']) => {
    setSelectedUnitId(id);
    setActiveRoomId('living');
  };

  return (
    <section id="floorplan" className="py-16 lg:py-24 bg-[#F2EDE4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header + Unit Type Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
              UNIT FLOOR PLAN &amp; INTERIOR
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] text-balance">
              전 세대 전용 83㎡ 아파트형 특화 평면
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="평형 타입 선택"
            className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#E4DDD0] border border-[#CFC6B6] rounded-lg self-start lg:self-auto"
          >
            {UNIT_TYPES.map((unit) => {
              const isActive = unit.id === selectedUnitId;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectUnit(unit.id)}
                  className={`px-2 sm:px-4 py-2 text-[11px] sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 text-center tabular-nums cursor-pointer ${
                    isActive
                      ? 'bg-[#1E2B24] text-[#FAF7F2]'
                      : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white/50'
                  }`}
                >
                  {unit.code} ({unit.units}실)
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Blueprint + Tabular Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Floorplan + Room Inspector */}
          <div className="lg:col-span-7 bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E6DFD2]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                    {activeUnit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">{activeUnit.structure}</p>
                </div>
                <div className="text-sm font-semibold text-[#8B6B3B] tabular-nums">
                  총 {activeUnit.units.toLocaleString()}실 공급
                </div>
              </div>

              <FloorPlanBlueprint
                unit={activeUnit}
                activeRoomId={activeRoomId}
                onSelectRoom={setActiveRoomId}
              />

              {/* Room Quick Buttons */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeUnit.roomSpecs.map((room) => {
                  const isActive = activeRoom.id === room.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setActiveRoomId(room.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#1E2B24] text-[#FAF7F2] border-[#1E2B24] font-semibold'
                          : 'bg-[#F2EDE4] text-[#44403C] border-[#D5CCBC] hover:border-[#8B6B3B]'
                      }`}
                    >
                      {room.name}
                    </button>
                  );
                })}
              </div>

              {/* Selected Room Detail */}
              <div className="mt-4 p-4 bg-[#F2EDE4] border border-[#D5CCBC] rounded-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#1C1917]">{activeRoom.name}</span>
                  <span className="text-xs font-semibold text-[#8B6B3B] tabular-nums">
                    계획 치수 {activeRoom.dimension}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#44403C]">{activeRoom.detail}</p>
              </div>
            </div>

            {/* Area Specification Table */}
            <div className="mt-6 pt-5 border-t border-[#E6DFD2] grid grid-cols-3 gap-2 sm:gap-4 text-center sm:text-left">
              <div>
                <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">전용면적</div>
                <div className="text-sm sm:text-lg font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                  {activeUnit.exclusiveArea}
                </div>
              </div>
              <div>
                <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">공용면적</div>
                <div className="text-sm sm:text-lg font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                  {activeUnit.commonArea}
                </div>
              </div>
              <div>
                <div className="text-[11px] sm:text-xs text-[#6B6359] whitespace-nowrap">계약면적</div>
                <div className="text-sm sm:text-lg font-bold text-[#1C1917] tabular-nums whitespace-nowrap mt-0.5">
                  {activeUnit.contractArea}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Model House Interior Photography Switcher & Highlights */}
          <div className="lg:col-span-5 bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-64 sm:h-72 lg:h-80 w-full bg-[#EAE3D5]">
                <ResilientImage
                  src={interiorView === 'living' ? IMAGES.living : IMAGES.master}
                  alt={
                    interiorView === 'living'
                      ? '전용 83㎡ 모델하우스 거실 및 오픈 주방 인테리어'
                      : '전용 83㎡ 모델하우스 안방 및 드레스룸 인테리어'
                  }
                  className="w-full h-full object-cover"
                  fallbackTitle="모델하우스 인테리어"
                />
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-semibold text-[#8B6B3B]">MODEL HOUSE VIEW</span>
                  <div className="inline-flex p-0.5 bg-[#EAE3D5] border border-[#CFC6B6] rounded-md">
                    <button
                      type="button"
                      onClick={() => setInteriorView('living')}
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        interiorView === 'living'
                          ? 'bg-[#1E2B24] text-[#FAF7F2] font-semibold'
                          : 'text-[#44403C] hover:text-[#1C1917]'
                      }`}
                    >
                      거실 · 주방
                    </button>
                    <button
                      type="button"
                      onClick={() => setInteriorView('master')}
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        interiorView === 'master'
                          ? 'bg-[#1E2B24] text-[#FAF7F2] font-semibold'
                          : 'text-[#44403C] hover:text-[#1C1917]'
                      }`}
                    >
                      안방 · 드레스룸
                    </button>
                  </div>
                </div>

                <h4 className="text-base font-bold text-[#1C1917] mb-3">
                  {activeUnit.code} 타입 주요 특화 설계
                </h4>
                <ul className="space-y-2.5 text-sm text-[#44403C]">
                  {activeUnit.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-serif text-xs font-bold text-[#8B6B3B] mt-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-4 bg-[#EAE3D5] border-t border-[#D5CCBC] flex items-center justify-between gap-2">
              <span className="text-[11.5px] sm:text-xs text-[#57534E]">
                유니트 실물 관람은 사전예약 후 가능합니다
              </span>
              <a
                href="#reservation"
                className="text-xs font-semibold text-[#1E2B24] hover:text-[#8B6B3B] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                관람 예약하기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
