"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import { useDemoState } from "@/components/DemoProvider";

type TabKey = "upcoming" | "completed" | "cancelled";

function AppointmentsContent() {
  const searchParams = useSearchParams();
  const justBooked = searchParams.get("booked") === "1";
  const { appointments, cancelAppointment } = useDemoState();
  const [activeTab, setActiveTab] = useState<TabKey>("upcoming");

  const upcomingList = appointments.filter((a) => a.status === "upcoming");
  const completedList = appointments.filter((a) => a.status === "completed");
  const cancelledList = appointments.filter((a) => a.status === "cancelled");

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "upcoming", label: "예정된 진료", count: upcomingList.length },
    { key: "completed", label: "진료 완료", count: completedList.length },
    { key: "cancelled", label: "취소", count: cancelledList.length },
  ];

  const currentItems =
    activeTab === "upcoming"
      ? upcomingList
      : activeTab === "completed"
      ? completedList
      : cancelledList;

  return (
    <AppShell mainClassName="gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          진료 및 예약 내역
        </h1>
        {justBooked ? (
          <div className="mt-gutter-xs px-gutter-lg py-gutter-md rounded-lg bg-success-container text-on-success-container flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="font-label text-label-md">
              비대면 진료 예약이 확정되었습니다. (시연용 예약 추가 완료)
            </span>
          </div>
        ) : null}
      </div>

      {/* Status Tabs */}
      <div
        role="tablist"
        aria-label="진료 상태 필터"
        className="grid grid-cols-3 gap-gutter-xs p-gutter-xs rounded-lg bg-light-surface-container md:max-w-lg"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`py-gutter-sm rounded-md font-label text-label-md transition-colors duration-state-change ${
                active
                  ? "bg-light-surface-bright text-light-primary shadow-sm"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {currentItems.length === 0 ? (
        <section className="py-12 flex flex-col items-center justify-center text-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant">
            <span
              className="material-symbols-outlined text-[28px]"
              aria-hidden="true"
            >
              event_busy
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-md text-light-on-surface">
              {activeTab === "cancelled"
                ? "취소된 진료 내역이 없습니다"
                : activeTab === "upcoming"
                ? "예정된 진료가 없습니다"
                : "완료된 진료 내역이 없습니다"}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {activeTab === "cancelled"
                ? "예약 취소 내역은 이곳에 표시됩니다."
                : "전문의 찾기에서 비대면 진료를 예약해 보세요."}
            </p>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {currentItems.map((apt) => (
            <article
              key={apt.id}
              className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-md">
                    <img
                      src={apt.doctorImage}
                      alt={apt.doctorName}
                      className="w-12 h-12 rounded-full object-cover border border-light-outline-variant shrink-0"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-title text-title-md text-light-on-surface">
                        {apt.doctorName}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {apt.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
                      apt.status === "upcoming"
                        ? "bg-light-secondary-container text-light-on-secondary-container"
                        : apt.status === "completed"
                        ? "bg-success-container text-on-success-container"
                        : "bg-light-error-container text-on-error-container"
                    }`}
                  >
                    {apt.badgeText}
                  </span>
                </header>

                {apt.dateTimeText ? (
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low flex items-center justify-between">
                    <div className="flex items-center gap-gutter-sm text-light-on-surface">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary"
                        aria-hidden="true"
                      >
                        event
                      </span>
                      <span className="font-body text-body-md tabular-nums">
                        {apt.dateTimeText}
                      </span>
                    </div>
                    {apt.feeText ? (
                      <span className="font-label text-label-md text-light-primary tabular-nums">
                        {apt.feeText}
                      </span>
                    ) : null}
                  </div>
                ) : null}

                {apt.note ? (
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {apt.note}
                  </p>
                ) : null}
              </div>

              {apt.status === "upcoming" ? (
                <footer className="flex items-center gap-gutter-sm">
                  <Link
                    href={`/consultation?doctor=${apt.doctorId}`}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-xs py-gutter-md px-gutter-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      videocam
                    </span>
                    <span>화상 진료실 입장</span>
                  </Link>
                  <Link
                    href={`/booking?doctor=${apt.doctorId}`}
                    className="py-gutter-md px-gutter-lg rounded-md bg-light-surface-container text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change"
                  >
                    시간 변경
                  </Link>
                  <button
                    type="button"
                    onClick={() => cancelAppointment(apt.id)}
                    className="py-gutter-md px-gutter-md rounded-md bg-light-error-container/50 text-light-error font-label text-label-md hover:bg-light-error-container transition-colors duration-state-change"
                  >
                    취소
                  </button>
                </footer>
              ) : apt.status === "completed" ? (
                <footer className="flex items-center gap-gutter-sm">
                  <Link
                    href={`/prescriptions/${apt.prescriptionId ?? "MD-20261205"}`}
                    className="flex-1 inline-flex items-center justify-center py-gutter-sm px-gutter-md rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:opacity-90"
                  >
                    처방전 보기
                  </Link>
                  <Link
                    href={`/booking?doctor=${apt.doctorId}`}
                    className="flex-1 inline-flex items-center justify-center py-gutter-sm px-gutter-md rounded-md bg-light-surface-container text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
                  >
                    재진 예약
                  </Link>
                </footer>
              ) : (
                <footer className="flex items-center gap-gutter-sm">
                  <Link
                    href={`/booking?doctor=${apt.doctorId}`}
                    className="flex-1 inline-flex items-center justify-center py-gutter-sm px-gutter-md rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                  >
                    다시 예약하기
                  </Link>
                </footer>
              )}
            </article>
          ))}
        </section>
      )}
    </AppShell>
  );
}

export default function AppointmentsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto min-h-screen bg-light-surface flex items-center justify-center font-body text-body-md text-light-on-surface-variant">
          진료 내역을 불러오는 중입니다...
        </div>
      }
    >
      <AppointmentsContent />
    </Suspense>
  );
}
