"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { DOCTORS } from "@/data/medion";

const SPECIALTIES = ["전체", "내과", "이비인후과", "피부과", "가정의학과"] as const;

export default function DoctorsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("전체");
  const [query, setQuery] = useState<string>("");
  const [instantOnly, setInstantOnly] = useState<boolean>(false);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchSpec =
      activeFilter === "전체" || doc.specialty === activeFilter;
    const matchInstant = !instantOnly || doc.isInstant;
    const searchable = [
      doc.name,
      doc.specialty,
      doc.hospital,
      doc.shortDescription,
      ...doc.tags,
    ]
      .join(" ")
      .toLowerCase();
    const matchQuery = !normalizedQuery || searchable.includes(normalizedQuery);
    return matchSpec && matchInstant && matchQuery;
  });

  return (
    <AppShell mainClassName="gap-gutter-lg">
      {/* Page Title & Search Bar */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <h1 className="font-headline text-headline-lg text-light-on-surface shrink-0">
          전문의 찾기
        </h1>
        <label className="w-full md:max-w-md flex flex-col gap-gutter-xs">
          <span className="sr-only">진료과, 증상, 의사 검색</span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="의사 이름, 병원명, 증상(감기, 비염 등) 검색"
              className="w-full pl-11 pr-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
            />
          </div>
        </label>
      </section>

      {/* Specialty Filter Chips */}
      <section
        aria-label="진료과 필터"
        className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs"
      >
        {SPECIALTIES.map((spec) => {
          const isSelected = activeFilter === spec;
          return (
            <button
              key={spec}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(spec)}
              className={`shrink-0 inline-flex items-center px-gutter-lg py-gutter-sm rounded-full transition-colors duration-state-change ${
                isSelected
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
              }`}
            >
              <span className="font-label text-label-md">{spec}</span>
            </button>
          );
        })}
      </section>

      {/* Result Count & Quick Toggle */}
      <div className="flex items-center justify-between">
        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          진료 가능 전문의{" "}
          <strong className="text-light-on-surface font-semibold">
            {filteredDoctors.length}
          </strong>
          명
        </span>
        <button
          type="button"
          aria-pressed={instantOnly}
          onClick={() => setInstantOnly((prev) => !prev)}
          className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full transition-colors duration-state-change ${
            instantOnly
              ? "bg-light-primary text-light-on-primary"
              : "bg-light-secondary-container text-light-on-secondary-container hover:opacity-90"
          }`}
        >
          <span
            className="material-symbols-outlined text-[16px]"
            aria-hidden="true"
          >
            bolt
          </span>
          <span className="font-label text-label-sm">
            {instantOnly ? "즉시 진료만 표시 중" : "즉시 진료 우선"}
          </span>
        </button>
      </div>

      {/* Doctor Cards List */}
      {filteredDoctors.length === 0 ? (
        <section className="py-12 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-center text-center gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant">
            <span
              className="material-symbols-outlined text-[24px]"
              aria-hidden="true"
            >
              search_off
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-md text-light-on-surface">
              조건에 맞는 전문의가 없습니다
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              검색어나 진료과 필터를 초기화해 보세요.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("전체");
              setQuery("");
              setInstantOnly(false);
            }}
            className="px-gutter-lg py-gutter-sm rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
          >
            필터 초기화
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-title text-title-md text-light-on-surface truncate">
                        {doc.name}
                      </h2>
                      <span
                        className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 tabular-nums ${
                          doc.isInstant
                            ? "bg-success-container text-on-success-container"
                            : "bg-light-secondary-container text-light-on-secondary-container"
                        }`}
                      >
                        {doc.availabilityBadge}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {doc.specialty} 전문의 · {doc.hospital}
                    </p>
                    <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
                      <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm tabular-nums">
                        <span
                          className="material-symbols-outlined material-symbols-filled text-[16px] text-warning"
                          aria-hidden="true"
                        >
                          star
                        </span>
                        {doc.rating} ({doc.reviewCount})
                      </span>
                      <span className="font-label text-label-sm">
                        경력 {doc.experienceYears}년
                      </span>
                    </div>
                  </div>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {doc.shortDescription}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
                <span className="font-label text-label-lg text-light-primary tabular-nums">
                  {doc.feeText}
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:opacity-90 transition-opacity duration-state-change"
                  >
                    프로필
                  </Link>
                  <Link
                    href={`/booking?doctor=${doc.id}`}
                    className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    진료 예약
                  </Link>
                </div>
              </footer>
            </article>
          ))}
        </section>
      )}
    </AppShell>
  );
}
