"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import { useDemoState } from "@/components/DemoProvider";

export default function PrescriptionsPage() {
  const { prescriptions } = useDemoState();
  const pendingCount = prescriptions.filter(
    (p) => p.statusVariant === "warning"
  ).length;

  return (
    <AppShell mainClassName="gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          처방전 보관함
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          발급된 전자처방전을 확인하고 가까운 약국으로 전송할 수 있습니다.
        </p>
      </div>

      {/* Summary Banner */}
      <section className="p-gutter-lg rounded-xl bg-light-secondary-container text-light-on-secondary-container flex items-center justify-between">
        <div className="flex items-center gap-gutter-md">
          <div className="w-11 h-11 rounded-full bg-light-surface-bright text-light-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true"
            >
              prescriptions
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">보유 전자처방전</span>
            <span className="font-body text-body-sm opacity-80 tabular-nums">
              총 {prescriptions.length}건 · 유효 처방전 {pendingCount}건
            </span>
          </div>
        </div>
        <span className="font-headline text-headline-md tabular-nums">
          {prescriptions.length}건
        </span>
      </section>

      {/* Prescription List */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {prescriptions.map((rx) => (
          <Link
            key={rx.id}
            href={`/prescriptions/${rx.id}`}
            className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low transition-colors duration-state-change flex flex-col justify-between gap-gutter-md"
          >
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className={`font-mono text-mono-sm tabular-nums ${
                    rx.statusVariant === "warning"
                      ? "text-light-secondary"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {rx.code}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  {rx.hospital} · {rx.doctorName} 전문의
                </h2>
              </div>
              <span
                className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
                  rx.statusVariant === "warning"
                    ? "bg-warning-container text-on-warning-container"
                    : "bg-success-container text-on-success-container"
                }`}
              >
                {rx.status}
              </span>
            </header>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant text-light-on-surface-variant">
              <span className="font-body text-body-sm tabular-nums truncate pr-2">
                {rx.summarySubtext}
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary shrink-0">
                <span>상세보기</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </span>
            </div>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
