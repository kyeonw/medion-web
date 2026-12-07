"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PATIENT_PROFILE } from "@/data/medion";

export const NAV_ITEMS = [
  { href: "/", icon: "home", label: "홈", matchExact: true },
  { href: "/doctors", icon: "stethoscope", label: "의사찾기", matchExact: false },
  {
    href: "/appointments",
    icon: "calendar_today",
    label: "진료내역",
    matchExact: false,
  },
  {
    href: "/prescriptions",
    icon: "description",
    label: "처방전",
    matchExact: false,
  },
  { href: "/mypage", icon: "person", label: "마이", matchExact: false },
] as const;

export function isNavActive(
  pathname: string,
  href: string,
  matchExact: boolean
) {
  if (matchExact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="주 메뉴"
      className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-bright border-t border-light-outline-variant px-gutter-sm py-gutter-sm grid grid-cols-5 items-center"
    >
      {NAV_ITEMS.map((item) => {
        const active = isNavActive(pathname, item.href, item.matchExact);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs transition-colors duration-state-change ${
              active
                ? "text-light-primary"
                : "text-light-on-surface-variant hover:text-light-primary"
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                active ? "material-symbols-filled" : ""
              }`}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span className="font-label text-label-sm">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function DesktopNavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="데스크톱 주 메뉴" className="hidden md:flex items-center gap-1 lg:gap-2">
      {NAV_ITEMS.map((item) => {
        const active = isNavActive(pathname, item.href, item.matchExact);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ${
              active
                ? "bg-light-secondary-container text-light-on-secondary-container"
                : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
            }`}
          >
            <span
              className={`material-symbols-outlined text-[18px] ${
                active ? "material-symbols-filled" : ""
              }`}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function DemoNoticeFooter() {
  return (
    <footer className="mt-auto px-page-margin pt-8 pb-4 text-center">
      <p className="font-body text-body-sm text-light-on-surface-variant/80">
        본 앱은 학교 과제 제출용 비대면 진료 시연 프로토타입이며, 실제 의료행위나 처방은 이루어지지 않습니다.
      </p>
    </footer>
  );
}

export default function AppShell({
  children,
  mainClassName = "",
}: {
  children: React.ReactNode;
  mainClassName?: string;
}) {
  const pathname = usePathname();
  const isMyPage = pathname === "/mypage";

  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen bg-light-surface md:border-x md:border-light-outline-variant md:shadow-sm flex flex-col pb-24 md:pb-8 relative">
      {/* Top App Header */}
      <header className="sticky top-0 z-20 bg-light-surface-bright border-b border-light-outline-variant px-page-margin md:px-8 py-gutter-md flex items-center justify-between gap-gutter-md">
        <Link href="/" className="flex items-center gap-gutter-sm shrink-0">
          <div className="w-8 h-8 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              medical_services
            </span>
          </div>
          <span className="font-headline text-headline-md text-light-primary tracking-tight">
            MEDION
          </span>
        </Link>

        <DesktopNavLinks />

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/appointments"
            aria-label="알림 보기"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              notifications
            </span>
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-light-secondary" />
          </Link>
          <Link
            href="/mypage"
            aria-label="마이페이지로 이동"
            className={`w-10 h-10 rounded-full overflow-hidden border bg-light-secondary-container shrink-0 ${
              isMyPage ? "border-light-primary ring-2 ring-light-primary/20" : "border-light-outline-variant"
            }`}
          >
            <img
              src={PATIENT_PROFILE.image}
              alt={`${PATIENT_PROFILE.name}님 프로필`}
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </header>

      <main
        className={`flex-1 px-page-margin md:px-8 pt-gutter-xl flex flex-col ${mainClassName}`}
      >
        {children}
      </main>

      <DemoNoticeFooter />
      <BottomNav />
    </div>
  );
}
