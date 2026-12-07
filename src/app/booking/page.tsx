"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ContextualShell from "@/components/ContextualShell";
import { useDemoState } from "@/components/DemoProvider";
import { DOCTORS } from "@/data/medion";

const DATES = [
  { id: "12-07", label: "오늘", day: "7", fullDate: "2026.12.07 (월)" },
  { id: "12-08", label: "화", day: "8", fullDate: "2026.12.08 (화)" },
  { id: "12-09", label: "수", day: "9", fullDate: "2026.12.09 (수)" },
  { id: "12-10", label: "목", day: "10", fullDate: "2026.12.10 (목)" },
  { id: "12-11", label: "금", day: "11", fullDate: "2026.12.11 (금)" },
];

const TIME_SLOTS = [
  { time: "14:00", label: "오후 2:00", disabled: false },
  { time: "14:30", label: "오후 2:30", disabled: false },
  { time: "15:00", label: "오후 3:00", disabled: false },
  { time: "15:30", label: "오후 3:30", disabled: false },
  { time: "16:00", label: "오후 4:00", disabled: false },
  { time: "16:30", label: "오후 4:30", disabled: true },
];

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor") || "kim-seoyeon";
  const doctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];
  const { addAppointment } = useDemoState();

  const [selectedDate, setSelectedDate] = useState(DATES[0].id);
  const [selectedTime, setSelectedTime] = useState("14:30");
  const [symptomText, setSymptomText] = useState(
    "어제 저녁부터 목이 따갑고 미열이 있어 비대면 진료를 신청합니다."
  );

  const handleConfirm = () => {
    const dateObj = DATES.find((d) => d.id === selectedDate) ?? DATES[0];
    const timeObj =
      TIME_SLOTS.find((t) => t.time === selectedTime) ?? TIME_SLOTS[1];

    addAppointment({
      id: `apt-${Date.now()}`,
      status: "upcoming",
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorImage: doctor.image,
      hospital: doctor.hospital,
      subtitle: `${doctor.hospital} · 비대면 화상 진료`,
      badgeText: "진료 확정",
      dateTimeText: `${dateObj.fullDate} ${timeObj.label}`,
      feeText: doctor.feeNumber,
      note: symptomText.trim() || undefined,
    });
    router.push("/appointments?booked=1");
  };

  const mobileStickyCta = (
    <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-bright border-t border-light-outline-variant px-page-margin py-gutter-md">
      <button
        type="button"
        onClick={handleConfirm}
        className="w-full inline-flex items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
      >
        <span className="font-label text-label-lg">예약 확정하기</span>
      </button>
    </div>
  );

  return (
    <ContextualShell
      title="비대면 진료 예약"
      backHref={`/doctors/${doctor.id}`}
      backLabel="이전 화면으로 돌아가기"
      bottomCta={mobileStickyCta}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section items-start">
        <div className="lg:col-span-7 flex flex-col gap-section">
          {/* Selected Doctor Summary */}
          <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-12 h-12 rounded-full object-cover border border-light-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {doctor.name}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {doctor.hospital} · 화상 비대면 진료
                </p>
              </div>
            </div>
            <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
              {doctor.specialty}
            </span>
          </section>

          {/* Date Selection */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                진료 날짜 선택
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                2026년 12월
              </span>
            </div>
            <div className="grid grid-cols-5 gap-gutter-sm">
              {DATES.map((date) => {
                const active = selectedDate === date.id;
                return (
                  <button
                    key={date.id}
                    type="button"
                    onClick={() => setSelectedDate(date.id)}
                    className={`py-gutter-md rounded-lg flex flex-col items-center gap-gutter-xs transition-colors duration-state-change ${
                      active
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm ${
                        active ? "" : "text-light-on-surface-variant"
                      }`}
                    >
                      {date.label}
                    </span>
                    <span className="font-title text-title-md tabular-nums">
                      {date.day}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Time Slot Selection */}
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface">
              진료 시간 선택
            </h2>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {TIME_SLOTS.map((slot) => {
                const active = selectedTime === slot.time;
                if (slot.disabled) {
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled
                      className="py-gutter-md rounded-md bg-light-surface-container text-light-on-surface-variant cursor-not-allowed line-through font-label text-label-md tabular-nums"
                    >
                      {slot.time}
                    </button>
                  );
                }
                return (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-gutter-md rounded-md font-label text-label-md tabular-nums transition-colors duration-state-change ${
                      active
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-section">
          {/* Symptom Description */}
          <section className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                증상 및 요청사항
              </span>
              <textarea
                rows={4}
                value={symptomText}
                onChange={(e) => setSymptomText(e.target.value)}
                placeholder="현재 겪고 있는 증상이나 복용 중인 약이 있다면 간단히 적어 주세요."
                className="w-full px-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
              />
            </label>
          </section>

          {/* Fee Summary */}
          <section className="p-gutter-lg rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-between">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">예상 결제 금액</span>
              <span className="font-body text-body-sm opacity-80">
                시연용 가상 결제 (실제 청구 없음)
              </span>
            </div>
            <span className="font-headline text-headline-md tabular-nums">
              {doctor.feeNumber}
            </span>
          </section>

          {/* Desktop Submit CTA */}
          <button
            type="button"
            onClick={handleConfirm}
            className="hidden md:inline-flex w-full items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">예약 확정하기</span>
          </button>
        </div>
      </div>
    </ContextualShell>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto min-h-screen bg-light-surface flex items-center justify-center font-body text-body-md text-light-on-surface-variant">
          예약 화면을 불러오는 중입니다...
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
