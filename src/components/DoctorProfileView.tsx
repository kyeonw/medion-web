"use client";

import Link from "next/link";
import ContextualShell from "@/components/ContextualShell";
import { useDemoState } from "@/components/DemoProvider";
import type { Doctor } from "@/data/medion";

export default function DoctorProfileView({ doctor }: { doctor: Doctor }) {
  const { favoriteDoctorIds, toggleFavoriteDoctor } = useDemoState();
  const isFavorite = favoriteDoctorIds.includes(doctor.id);

  const favoriteButton = (
    <button
      type="button"
      onClick={() => toggleFavoriteDoctor(doctor.id)}
      aria-label="관심 의사 저장"
      aria-pressed={isFavorite}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-state-change ${
        isFavorite
          ? "bg-light-error-container text-light-error border-light-error/30"
          : "bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low"
      }`}
    >
      <span
        className={`material-symbols-outlined text-[20px] ${
          isFavorite ? "material-symbols-filled" : ""
        }`}
        aria-hidden="true"
      >
        {isFavorite ? "favorite" : "favorite_border"}
      </span>
    </button>
  );

  const mobileBottomCta = (
    <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-bright border-t border-light-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-md">
      <Link
        href={`/consultation?doctor=${doctor.id}`}
        className="px-gutter-lg py-gutter-md rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
      >
        즉시 진료
      </Link>
      <Link
        href={`/booking?doctor=${doctor.id}`}
        className="flex-1 inline-flex items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
      >
        <span className="font-label text-label-lg">진료 예약 신청하기</span>
      </Link>
    </div>
  );

  return (
    <ContextualShell
      title="전문의 프로필"
      backHref="/doctors"
      backLabel="의사 목록으로 돌아가기"
      rightSlot={favoriteButton}
      bottomCta={mobileBottomCta}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section items-start">
        {/* Doctor Identity Hero */}
        <section className="lg:col-span-5 p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col items-center text-center gap-gutter-md">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-24 h-24 rounded-full object-cover border-2 border-light-secondary-container"
          />
          <div className="flex flex-col gap-gutter-xs items-center">
            <span
              className={`font-label text-label-sm px-gutter-md py-gutter-xs rounded-full ${
                doctor.isInstant
                  ? "bg-success-container text-on-success-container"
                  : "bg-light-secondary-container text-light-on-secondary-container"
              }`}
            >
              {doctor.isInstant
                ? "즉시 비대면 진료 가능"
                : doctor.availabilityBadge}
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface mt-1">
              {doctor.name}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {doctor.hospital} · {doctor.specialty} 전문의
            </p>
          </div>

          <div className="w-full grid grid-cols-3 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-title text-title-md text-light-primary tabular-nums">
                {doctor.rating}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                환자 평점
              </span>
            </div>
            <div className="flex flex-col items-center gap-gutter-xs border-x border-light-outline-variant">
              <span className="font-title text-title-md text-light-primary tabular-nums">
                {doctor.experienceYears}년
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                임상 경력
              </span>
            </div>
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-title text-title-md text-light-primary tabular-nums">
                {doctor.consultationCount}건
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                비대면 진료
              </span>
            </div>
          </div>

          {/* Desktop CTA inside hero card */}
          <div className="hidden md:flex w-full items-center gap-gutter-sm pt-gutter-sm">
            <Link
              href={`/consultation?doctor=${doctor.id}`}
              className="px-gutter-lg py-gutter-md rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              즉시 진료
            </Link>
            <Link
              href={`/booking?doctor=${doctor.id}`}
              className="flex-1 inline-flex items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">
                진료 예약 신청하기
              </span>
            </Link>
          </div>
        </section>

        <div className="lg:col-span-7 flex flex-col gap-section">
          {/* Specialties & Symptom Tags */}
          <section className="flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-light-on-surface">
              주요 진료 분야
            </h3>
            <div className="flex flex-wrap gap-gutter-sm">
              {doctor.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {/* Doctor Bio & Credentials */}
          <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-light-on-surface">
              의사 소개 및 약력
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {doctor.bio}
            </p>
            <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  school
                </span>
                <span>{doctor.education}</span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  local_hospital
                </span>
                <span>{doctor.currentRole}</span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>{doctor.hours}</span>
              </li>
            </ul>
          </section>

          {/* Consultation Fee */}
          <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                비대면 진료비 안내
              </h3>
              <span className="font-title text-title-md text-light-primary tabular-nums">
                {doctor.feeNumber}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              건강보험 적용 기준 예상 본인부담금이며, 처방전 발급 수수료가
              포함되어 있습니다.
            </p>
          </section>
        </div>
      </div>
    </ContextualShell>
  );
}
