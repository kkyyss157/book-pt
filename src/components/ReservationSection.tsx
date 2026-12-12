import React, { useEffect, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Calendar,
  X,
  MessageSquareText,
  Copy,
  Check,
} from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  visitDate: string;
  visitTime: string;
  unitInterest: string;
  memo: string;
  createdAt: string;
  smsConfigured?: boolean;
  adminSmsSent?: boolean;
  customerSmsSent?: boolean;
  receiverPhone?: string;
  smsText?: string;
}

const STORAGE_KEY = 'tresciel_visit_reservations_v1';

function formatKoreanPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function getDefaultTomorrowDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

function buildFallbackSmsText(record: ReservationRecord): string {
  return (
    `[방문예약]\n` +
    `이름: ${record.name}\n` +
    `전화번호: ${record.phone}\n` +
    `방문일자: ${record.visitDate}`
  );
}

function buildSmsDeepLink(phoneDigits: string, bodyText: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const encodedBody = encodeURIComponent(bodyText);
  return `sms:${cleanDigits}?body=${encodedBody}`;
}

export const ReservationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState(getDefaultTomorrowDate);
  const [visitTime, setVisitTime] = useState('14:00 ~ 16:00');
  const [unitInterest, setUnitInterest] = useState('83㎡ A1 (4Bay 판상형)');
  const [memo, setMemo] = useState('');
  const [smsConsent, setSmsConsent] = useState(true);
  const [agreed, setAgreed] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ReservationRecord | null>(null);
  const [savedList, setSavedList] = useState<ReservationRecord[]>([]);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [copiedSms, setCopiedSms] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedList(parsed);
        }
      }
    } catch {
      // Ignore storage parse failure
    }
  }, []);

  const persistRecords = (records: ReservationRecord[]) => {
    setSavedList(records);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage write failure
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      nextErrors.name = '성함을 2자 이상 정확히 입력해 주세요.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!/^01[016789]\d{7,8}$/.test(phoneDigits)) {
      nextErrors.phone = '올바른 휴대폰 번호(예: 010-1234-5678)를 입력해 주세요.';
    }

    if (!visitDate) {
      nextErrors.visitDate = '희망 방문일자를 선택해 주세요.';
    }

    if (!agreed) {
      nextErrors.agreed = '개인정보 수집 및 이용 동의가 필요합니다.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: phoneDigits,
          visitDate,
          visitTime,
          unitInterest,
          memo: memo.trim(),
          agreed,
          smsConsent,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        setSubmitError(data?.error || '예약 접수 중 오류가 발생했습니다. 다시 시도해 주세요.');
        setIsSubmitting(false);
        return;
      }

      const newRecord: ReservationRecord = {
        id: data.reservation.id,
        name: data.reservation.name,
        phone: data.reservation.phone,
        visitDate: data.reservation.visitDate,
        visitTime: data.reservation.visitTime,
        unitInterest: data.reservation.unitInterest,
        memo: data.reservation.memo || '',
        createdAt: new Date().toLocaleString('ko-KR'),
        smsConfigured: Boolean(data.sms?.configured),
        adminSmsSent: Boolean(data.sms?.adminSent),
        customerSmsSent: Boolean(data.sms?.customerSent),
        receiverPhone: data.sms?.receiverPhone || PROJECT_INFO.smsReceiverPhone,
        smsText: data.sms?.smsText,
      };

      persistRecords([newRecord, ...savedList]);
      setSubmittedRecord(newRecord);
      setErrors({});
      setName('');
      setPhone('');
      setMemo('');
      setAgreed(false);
      setCopiedSms(false);
    } catch {
      setSubmitError('네트워크 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelReservation = (id: string) => {
    const filtered = savedList.filter((item) => item.id !== id);
    persistRecords(filtered);
    if (submittedRecord?.id === id) {
      setSubmittedRecord(null);
    }
  };

  const handleCopySmsText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSms(true);
      setTimeout(() => setCopiedSms(false), 2500);
    } catch {
      setCopiedSms(false);
    }
  };

  const activeSmsText = submittedRecord
    ? submittedRecord.smsText || buildFallbackSmsText(submittedRecord)
    : '';
  const receiverPhoneDisplay =
    submittedRecord?.receiverPhone || PROJECT_INFO.smsReceiverPhone;
  const receiverPhoneDigits = receiverPhoneDisplay.replace(/\D/g, '');

  return (
    <section id="reservation" className="py-16 lg:py-24 bg-[#F2EDE4] text-[#1C1917] border-t border-[#D5CCBC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Model House Info & Consultation Desk */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B3B] mb-2">
              VIP RESERVATION
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] leading-snug text-balance">
              모델하우스 사전 방문예약 및 분양 상담
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#44403C]">
              원활한 유니트 관람과 기다림 없는 1:1 전담 상담을 위해 방문예약제로 운영됩니다. 예약 접수 시 홍보관 상세 약도와 주차 안내 문자를 받아보실 수 있습니다.
            </p>

            {/* Direct Phone Call Box */}
            <div className="mt-8 p-6 bg-[#FCFBF8] border border-[#D5CCBC] rounded-lg">
              <div className="text-xs font-medium text-[#8B6B3B] mb-1">분양 홍보관 대표번호</div>
              <a
                href={`tel:${PROJECT_INFO.phone}`}
                className="inline-flex items-center gap-3 font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] hover:text-[#8B6B3B] transition-colors tabular-nums"
              >
                <Phone className="w-6 h-6 text-[#8B6B3B]" />
                <span>{PROJECT_INFO.phone}</span>
              </a>

              <div className="mt-5 pt-5 border-t border-[#E6DFD2] space-y-3 text-sm text-[#44403C]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8B6B3B] shrink-0 mt-0.5" />
                  <span>{PROJECT_INFO.hours}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8B6B3B] shrink-0 mt-0.5" />
                  <span>{PROJECT_INFO.modelHouseAddress}</span>
                </div>
              </div>
            </div>

            {/* 3 Numbered Pre-reservation Benefits */}
            <div className="mt-6 space-y-3 text-sm text-[#44403C]">
              <div className="flex items-start gap-3">
                <span className="font-serif font-bold text-[#8B6B3B] tabular-nums">01.</span>
                <span>대기 시간 없는 사전예약자 전용 우선 입장 및 발렛·주차 안내</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-serif font-bold text-[#8B6B3B] tabular-nums">02.</span>
                <span>전용 83㎡ A1·A2·B 타입별 잔여 호실 및 조망권 비교 브리핑</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-serif font-bold text-[#8B6B3B] tabular-nums">03.</span>
                <span>예약 접수 즉시 지정 번호({PROJECT_INFO.smsReceiverPhone})로 방문 일정 문자 전달</span>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Reservation Form */}
          <div className="lg:col-span-7 bg-[#FCFBF8] text-[#1C1917] rounded-lg p-6 sm:p-8 border border-[#D5CCBC]">
            {submittedRecord ? (
              <div className="py-2">
                <div className="flex items-start gap-3 pb-5 border-b border-[#E6DFD2]">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                      방문예약 신청이 정상 접수되었습니다
                    </h3>
                    <p className="text-sm text-[#44403C] mt-1">
                      {submittedRecord.smsConfigured && submittedRecord.adminSmsSent
                        ? `담당자 번호(${receiverPhoneDisplay})로 방문예약 SMS가 자동 발송되었습니다.`
                        : `아래 버튼을 누르면 ${receiverPhoneDisplay} 번호로 이름·전화번호·방문일자 문자를 바로 전송하실 수 있습니다.`}
                    </p>
                  </div>
                </div>

                <dl className="my-5 divide-y divide-[#E6DFD2] border border-[#D5CCBC] rounded-md bg-[#F4EFE6] text-sm">
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-semibold text-[#6B6359]">예약번호</dt>
                    <dd className="col-span-2 font-bold text-[#8B6B3B] tabular-nums">
                      {submittedRecord.id}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-semibold text-[#6B6359]">예약자 성함</dt>
                    <dd className="col-span-2 text-[#1C1917] font-medium">{submittedRecord.name}</dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-semibold text-[#6B6359]">연락처</dt>
                    <dd className="col-span-2 text-[#1C1917] tabular-nums">
                      {submittedRecord.phone}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-semibold text-[#6B6359]">방문 예정일시</dt>
                    <dd className="col-span-2 text-[#1C1917] tabular-nums">
                      {submittedRecord.visitDate} · {submittedRecord.visitTime}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-semibold text-[#6B6359]">관심 타입</dt>
                    <dd className="col-span-2 text-[#1C1917]">{submittedRecord.unitInterest}</dd>
                  </div>
                </dl>

                {/* SMS Confirmation & Mobile SMS App Action Box */}
                <div className="mb-6 p-4 rounded-md bg-[#F4EFE6] border border-[#B5945B]/55">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B6B3B]">
                      <MessageSquareText className="w-4 h-4 shrink-0" />
                      <span>
                        {submittedRecord.smsConfigured && submittedRecord.adminSmsSent
                          ? `방문예약 SMS 발송 완료 (${receiverPhoneDisplay})`
                          : `방문예약 SMS 수신번호: ${receiverPhoneDisplay}`}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopySmsText(activeSmsText)}
                      className="inline-flex items-center gap-1 text-xs text-[#44403C] hover:text-[#1C1917] transition-colors cursor-pointer"
                    >
                      {copiedSms ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-700 font-semibold">복사됨</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>문자 내용 복사</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1C1917] bg-[#FCFBF8] p-3 rounded border border-[#D5CCBC]">
                    {activeSmsText}
                  </pre>

                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildSmsDeepLink(receiverPhoneDigits, activeSmsText)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageSquareText className="w-4 h-4 text-[#D8C194]" />
                      <span>{receiverPhoneDisplay}로 방문예약 문자 보내기</span>
                    </a>
                  </div>

                  {!submittedRecord.smsConfigured && (
                    <p className="mt-2.5 text-[11px] text-[#57534E] leading-relaxed">
                      ※ 예약 즉시 {receiverPhoneDisplay}로 자동 SMS 발송을 연동하려면 관리자 설정(Secrets)에 SOLAPI API 키와 발신번호 등록이 필요합니다. 미등록 상태에서도 위 버튼으로 스마트폰 문자 앱에서 즉시 전송할 수 있습니다.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] rounded-md transition-colors cursor-pointer"
                  >
                    추가 예약 신청하기
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCancelReservation(submittedRecord.id)}
                    className="px-4 py-2.5 text-sm font-medium text-[#44403C] border border-[#CFC6B6] hover:bg-[#F2EDE4] rounded-md transition-colors cursor-pointer"
                  >
                    접수 내역 취소
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="pb-5 mb-6 border-b border-[#E6DFD2]">
                  <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                    관심고객 등록 및 방문예약
                  </h3>
                  <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                    필수 항목을 입력하시면 모델하우스 우선 관람 예약과 문자 안내를 받으실 수 있습니다.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      성함 <span className="text-[#8B6B3B]">*</span>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="예: 홍길동"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8C8478] bg-[#F5F1E8] border border-[#CFC6B6] rounded-md focus:outline-none focus:border-[#8B6B3B]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      연락처 (문자 수신 번호) <span className="text-[#8B6B3B]">*</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatKoreanPhone(e.target.value));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8C8478] bg-[#F5F1E8] border border-[#CFC6B6] rounded-md tabular-nums focus:outline-none focus:border-[#8B6B3B]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      희망 방문일자 <span className="text-[#8B6B3B]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayDate()}
                        value={visitDate}
                        onChange={(e) => {
                          setVisitDate(e.target.value);
                          if (errors.visitDate) setErrors((prev) => ({ ...prev, visitDate: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-[#F5F1E8] border border-[#CFC6B6] rounded-md tabular-nums focus:outline-none focus:border-[#8B6B3B]"
                      />
                    </div>
                    {errors.visitDate && (
                      <p className="mt-1 text-xs text-rose-700">{errors.visitDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      희망 시간대
                    </label>
                    <select
                      id="res-time"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-[#F5F1E8] border border-[#CFC6B6] rounded-md tabular-nums focus:outline-none focus:border-[#8B6B3B]"
                    >
                      <option value="10:00 ~ 12:00">오전 10:00 ~ 12:00</option>
                      <option value="12:00 ~ 14:00">오후 12:00 ~ 14:00</option>
                      <option value="14:00 ~ 16:00">오후 14:00 ~ 16:00</option>
                      <option value="16:00 ~ 18:00">오후 16:00 ~ 18:00</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="block text-xs font-semibold text-[#44403C] mb-2">
                    관심 평형 타입
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      '83㎡ A1 (4Bay 판상형)',
                      '83㎡ A2 (실속형)',
                      '83㎡ B (타워형)',
                      '전체 타입 상담',
                    ].map((opt) => {
                      const active = unitInterest === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setUnitInterest(opt)}
                          className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#1E2B24] text-[#FAF7F2] border-[#1E2B24] font-semibold'
                              : 'bg-[#F5F1E8] text-[#44403C] border-[#CFC6B6] hover:border-[#8B6B3B]'
                          }`}
                        >
                          {opt.split(' (')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="res-memo"
                    className="block text-xs font-semibold text-[#44403C] mb-1.5"
                  >
                    문의사항 (선택)
                  </label>
                  <input
                    id="res-memo"
                    type="text"
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="예: 고층 공원 조망 호실 및 분양 조건 문의"
                    className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8C8478] bg-[#F5F1E8] border border-[#CFC6B6] rounded-md focus:outline-none focus:border-[#8B6B3B]"
                  />
                </div>

                {/* SMS Consent & Privacy Consent */}
                <div className="mt-5 pt-4 border-t border-[#E6DFD2] space-y-2.5">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={smsConsent}
                      onChange={(e) => setSmsConsent(e.target.checked)}
                      className="w-4 h-4 shrink-0 accent-[#1E2B24] rounded"
                    />
                    <span className="text-xs sm:text-sm text-[#1C1917]">
                      휴대폰 문자로 예약 확정 및 모델하우스 위치 안내 수신
                    </span>
                  </label>

                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => {
                          setAgreed(e.target.checked);
                          if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }));
                        }}
                        className="w-4 h-4 shrink-0 accent-[#1E2B24] rounded"
                      />
                      <span className="text-xs sm:text-sm text-[#44403C]">
                        개인정보 수집·이용 동의 (필수)
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyModal(true)}
                      className="text-xs text-[#6B6359] hover:text-[#1C1917] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      전문 보기
                    </button>
                  </div>
                  {errors.agreed && (
                    <p className="text-xs text-rose-700">{errors.agreed}</p>
                  )}
                </div>

                {submitError && (
                  <p className="mt-4 p-3 rounded bg-rose-50 border border-rose-300 text-xs sm:text-sm text-rose-800">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                >
                  {isSubmitting ? '예약 접수 및 문자 처리 중...' : '방문예약 신청 및 문자 받기'}
                </button>
              </form>
            )}

            {/* Saved Local Reservations List if any exist */}
            {savedList.length > 0 && !submittedRecord && (
              <div className="mt-6 pt-5 border-t border-[#E6DFD2]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#44403C] mb-2.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8B6B3B]" />
                  <span>최근 접수한 방문예약 ({savedList.length}건)</span>
                </div>
                <div className="space-y-2">
                  {savedList.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#F4EFE6] border border-[#D5CCBC] rounded text-xs"
                    >
                      <div className="tabular-nums text-[#44403C]">
                        <span className="font-semibold text-[#1C1917]">{item.name}</span>
                        <span className="mx-1.5 text-[#BDB4A4]">·</span>
                        <span>{item.visitDate} ({item.visitTime})</span>
                        <span className="mx-1.5 text-[#BDB4A4]">·</span>
                        <span className="text-[#8B6B3B] font-semibold">{item.unitInterest.split(' (')[0]}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelReservation(item.id)}
                        className="text-[#6B6359] hover:text-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        취소
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <div className="bg-[#FCFBF8] text-[#1C1917] max-w-md w-full rounded-lg border border-[#D5CCBC] p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6DFD2]">
              <h4 id="privacy-modal-title" className="font-serif text-lg font-bold text-[#1C1917]">
                개인정보 수집 및 이용 안내
              </h4>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                aria-label="닫기"
                className="p-1.5 rounded hover:bg-[#EAE3D5] text-[#44403C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-4 text-xs sm:text-sm text-[#44403C] space-y-2.5 leading-relaxed">
              <p>
                <strong className="text-[#1C1917]">1. 수집 항목:</strong> 성함, 연락처, 희망 방문일시, 관심 타입 및 상담 문의 내용
              </p>
              <p>
                <strong className="text-[#1C1917]">2. 수집 및 이용 목적:</strong> 북청라 푸르지오 트레시엘 모델하우스 사전 방문예약 확인, 홍보관 위치 문자 안내, 분양 조건 및 잔여 세대 상담 진행
              </p>
              <p>
                <strong className="text-[#1C1917]">3. 보유 및 이용 기간:</strong> 분양 상담 완료 및 고객 요청에 의한 철회 시 지체 없이 파기합니다.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E6DFD2] flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setAgreed(true);
                  setShowPrivacyModal(false);
                }}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF7F2] bg-[#1E2B24] hover:bg-[#2A3B32] rounded-md cursor-pointer"
              >
                확인 및 동의
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
