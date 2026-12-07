"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import { useDemoState } from "@/components/DemoProvider";
import { DOCTORS, PATIENT_PROFILE } from "@/data/medion";

const FEATURED_HOME_IDS = ["kim-seoyeon", "lee-junho", "choi-minsu"];

const SHORTCUTS = [
  {
    href: "/doctors",
    icon: "bolt",
    title: "즉시 비대면 진료",
    desc: "대기 없이 5분 내 연결",
  },
  {
    href: "/booking",
    icon: "calendar_month",
    title: "날짜 지정 예약",
    desc: "원하는 시간에 전문의 예약",
  },
  {
    href: "/prescriptions",
    icon: "prescriptions",
    title: "전자처방전 조회",
    desc: "약국 전송 및 복약 안내",
  },
  {
    href: "/appointments",
    icon: "fact_check",
    title: "진료 예약 관리",
    desc: "예약 현황 및 진료 내역",
  },
];

export default function HomePage() {
  const { appointments } = useDemoState();
  const upcoming = appointments.find((a) => a.status === "upcoming");
  const featuredDoctors = DOCTORS.filter((d) =>
    FEATURED_HOME_IDS.includes(d.id)
  );
  const upcomingDoctor =
    DOCTORS.find((d) => d.id === upcoming?.doctorId) ?? DOCTORS[0];

  return (
    <AppShell mainClassName="gap-section">
      {/* Greeting & Quick Search */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-body text-body-md text-light-on-surface-variant">
            안녕하세요, {PATIENT_PROFILE.name}님
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            오늘 어디가 불편하신가요?
          </h1>
        </div>
        <Link
          href="/doctors"
          className="md:w-80 lg:w-96 flex items-center gap-gutter-md px-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary transition-colors duration-state-change"
        >
          <span
            className="material-symbols-outlined text-[20px] text-light-secondary"
            aria-hidden="true"
          >
            search
          </span>
          <span className="font-body text-body-md truncate">
            진료과, 증상, 의사 이름을 검색해 보세요
          </span>
        </Link>
      </section>

      {/* Upcoming Appointment Banner */}
      <section aria-label="다가오는 비대면 진료">
        <article className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-primary text-light-on-primary shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-md">
            <header className="flex items-start justify-between md:justify-start gap-gutter-sm md:gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img
                  src={upcoming ? upcoming.doctorImage : upcomingDoctor.image}
                  alt={upcoming ? upcoming.doctorName : upcomingDoctor.name}
                  className="w-12 h-12 rounded-full object-cover border border-light-on-primary-container shrink-0"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-primary-container">
                    {upcoming ? "오늘 예정된 화상 진료" : "추천 비대면 진료"}
                  </span>
                  <h2 className="font-title text-title-md text-light-on-primary">
                    {upcoming
                      ? `${upcoming.doctorName} · ${upcomingDoctor.specialty}`
                      : `${upcomingDoctor.name} · ${upcomingDoctor.specialty}`}
                  </h2>
                </div>
              </div>
              <span className="font-label text-label-md px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container tabular-nums shrink-0">
                {upcoming?.dateTimeText?.includes("오후")
                  ? upcoming.dateTimeText.split(" ").slice(-2).join(" ")
                  : "오후 2:30"}
              </span>
            </header>
            <p className="font-body text-body-sm text-light-on-primary-container">
              진료 시작 10분 전부터 화상 진료실에 입장하실 수 있습니다.
            </p>
          </div>

          <footer className="flex items-center gap-gutter-sm md:shrink-0">
            <Link
              href={`/consultation?doctor=${upcomingDoctor.id}`}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-gutter-sm py-gutter-md px-gutter-lg rounded-md bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 transition-opacity duration-state-change"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                videocam
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">
                화상 진료 입장
              </span>
            </Link>
            <Link
              href="/appointments"
              className="py-gutter-md px-gutter-lg rounded-md bg-light-primary-container text-light-on-primary hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">일정 보기</span>
            </Link>
          </footer>
        </article>
      </section>

      {/* Service Shortcuts (2x2 on Mobile, 4-col on Desktop) */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface">
            빠른 의료 서비스
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {SHORTCUTS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change flex flex-col gap-gutter-md"
            >
              <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface">
            지금 바로 진료 가능한 전문의
          </h2>
          <Link
            href="/doctors"
            className="font-label text-label-md text-light-secondary hover:underline"
          >
            전체 보기
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {featuredDoctors.map((doc) => (
            <Link
              key={doc.id}
              href={`/doctors/${doc.id}`}
              className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change flex items-center gap-gutter-md"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="w-14 h-14 rounded-full object-cover border border-light-outline-variant shrink-0"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {doc.name}
                  </h3>
                  <span
                    className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
                      doc.id === "choi-minsu"
                        ? "bg-light-secondary-container text-light-on-secondary-container"
                        : "bg-success-container text-on-success-container"
                    }`}
                  >
                    {doc.homeBadge}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {doc.specialty} · {doc.hospital}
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
                  <span className="font-label text-label-sm tabular-nums">
                    {doc.feeText}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
