"use client";

import Link from "next/link";
import { BottomNav, DemoNoticeFooter, DesktopNavLinks } from "./AppShell";

interface ContextualShellProps {
  title: string;
  backHref: string;
  backLabel: string;
  rightSlot?: React.ReactNode;
  showBottomNav?: boolean;
  bottomCta?: React.ReactNode;
  children: React.ReactNode;
}

export default function ContextualShell({
  title,
  backHref,
  backLabel,
  rightSlot,
  showBottomNav = false,
  bottomCta,
  children,
}: ContextualShellProps) {
  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen bg-light-surface md:border-x md:border-light-outline-variant md:shadow-sm flex flex-col pb-28 md:pb-10 relative">
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 bg-light-surface-bright border-b border-light-outline-variant px-page-margin md:px-8 py-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Link
            href={backHref}
            aria-label={backLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change shrink-0"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              arrow_back
            </span>
          </Link>
          <h1 className="font-title text-title-lg text-light-on-surface truncate">
            {title}
          </h1>
        </div>

        <div className="hidden lg:block">
          <DesktopNavLinks />
        </div>

        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </header>

      <main className="flex-1 px-page-margin md:px-8 pt-gutter-xl flex flex-col gap-section">
        {children}
      </main>

      <DemoNoticeFooter />

      {bottomCta}
      {showBottomNav ? <BottomNav /> : null}
    </div>
  );
}
