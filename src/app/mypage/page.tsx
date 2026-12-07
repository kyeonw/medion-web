"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { PATIENT_PROFILE } from "@/data/medion";

export default function MyPage() {
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const showDemoMessage = (msg: string) => {
    setInfoMessage(msg);
  };

  return (
    <AppShell mainClassName="gap-section">
      {/* User Identity Card */}
      <section className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-light-outline-variant shrink-0">
            <img
              src={PATIENT_PROFILE.image}
              alt={`${PATIENT_PROFILE.name}님 프로필 사진`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              {PATIENT_PROFILE.name}님
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {PATIENT_PROFILE.email}
            </p>
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              {PATIENT_PROFILE.phone}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            showDemoMessage(
              "내 정보 수정 화면은 학교 과제 시연용 데모 버튼입니다."
            )
          }
          className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0 hover:opacity-90 transition-opacity duration-state-change"
        >
          내 정보 수정
        </button>
      </section>

      {infoMessage ? (
        <div className="px-gutter-lg py-gutter-md rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm">{infoMessage}</span>
          <button
            type="button"
            onClick={() => setInfoMessage(null)}
            aria-label="안내 닫기"
            className="text-light-on-secondary-container hover:opacity-75"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-section items-start">
        {/* Healthcare & Payment Settings */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-light-on-surface-variant px-gutter-xs">
            진료 및 결제 관리
          </h2>
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant overflow-hidden">
            <Link
              href="/appointments"
              className="px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary"
                  aria-hidden="true"
                >
                  family_restroom
                </span>
                <span className="font-body text-body-lg text-light-on-surface">
                  가족 대리 진료 관리
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </Link>
            <button
              type="button"
              onClick={() =>
                showDemoMessage(
                  `등록된 시연 카드: ${PATIENT_PROFILE.cardLabel} (실제 결제 불가)`
                )
              }
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change text-left"
            >
              <div className="flex items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary"
                  aria-hidden="true"
                >
                  credit_card
                </span>
                <span className="font-body text-body-lg text-light-on-surface">
                  결제 카드 관리 ({PATIENT_PROFILE.cardLabel})
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                showDemoMessage(
                  `기본 약국으로 '${PATIENT_PROFILE.defaultPharmacy}'이 설정되어 있습니다.`
                )
              }
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change text-left"
            >
              <div className="flex items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary"
                  aria-hidden="true"
                >
                  local_pharmacy
                </span>
                <span className="font-body text-body-lg text-light-on-surface">
                  자주 가는 약국 설정
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          </div>
        </section>

        <div className="flex flex-col gap-section">
          {/* Notification & Privacy Toggles */}
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-label text-label-md text-light-on-surface-variant px-gutter-xs">
              알림 및 앱 설정
            </h2>
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant overflow-hidden">
              <label className="px-gutter-lg py-gutter-md flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-secondary"
                    aria-hidden="true"
                  >
                    notifications_active
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface">
                    진료 예약 및 복약 알림
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={notifyEnabled}
                  onChange={(e) => setNotifyEnabled(e.target.checked)}
                  className="w-5 h-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
              </label>
              <label className="px-gutter-lg py-gutter-md flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-secondary"
                    aria-hidden="true"
                  >
                    fingerprint
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface">
                    생체 인증 간편 로그인
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={biometricEnabled}
                  onChange={(e) => setBiometricEnabled(e.target.checked)}
                  className="w-5 h-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
              </label>
            </div>
          </section>

          {/* Support & Sign Out */}
          <section className="flex flex-col gap-gutter-md">
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  showDemoMessage(
                    "MEDION은 학교 과제 제출용 시연 앱으로, 실제 고객센터 및 의료 상담은 운영되지 않습니다."
                  )
                }
                className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-light-surface-container-low transition-colors duration-state-change text-left"
              >
                <div className="flex items-center gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    help
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface">
                    고객센터 및 자주 묻는 질문
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
              <Link
                href="/login"
                className="px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-light-error-container/30 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md text-light-error">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    logout
                  </span>
                  <span className="font-body text-body-lg">로그아웃</span>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
