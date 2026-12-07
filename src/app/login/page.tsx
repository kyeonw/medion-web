"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("minji.kim@medion.kr");
  const [password, setPassword] = useState("medion1234");
  const [showPw, setShowPw] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [helperMsg, setHelperMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-light-surface-container-low flex items-center justify-center md:py-10">
      <div className="w-full max-w-md min-h-screen md:min-h-0 bg-light-surface md:rounded-2xl md:border md:border-light-outline-variant md:shadow-sm flex flex-col justify-center px-page-margin py-10">
        {/* Brand Header */}
        <header className="flex flex-col items-center text-center gap-gutter-md mb-8">
          <div className="w-14 h-14 rounded-2xl bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
            <span
              className="material-symbols-outlined text-[30px]"
              aria-hidden="true"
            >
              medical_services
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile text-light-primary tracking-tight">
              MEDION
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              언제 어디서나 신뢰할 수 있는 비대면 진료
            </p>
          </div>
        </header>

        {/* Login Card */}
        <main className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-lg">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                이메일
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                >
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일 주소를 입력해 주세요"
                  inputMode="email"
                  className="w-full pl-11 pr-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                비밀번호
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                >
                  lock
                </span>
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="비밀번호를 입력해 주세요"
                  className="w-full pl-11 pr-11 py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((prev) => !prev)}
                  aria-label="비밀번호 표시 전환"
                  className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    {showPw ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between pt-gutter-xs">
              <label className="inline-flex items-center gap-gutter-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepLoggedIn}
                  onChange={(e) => setKeepLoggedIn(e.target.checked)}
                  className="w-4 h-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  로그인 유지
                </span>
              </label>
              <button
                type="button"
                onClick={() =>
                  setHelperMsg(
                    "시연용 데모 화면입니다. 바로 '로그인하기'를 눌러 체험하실 수 있습니다."
                  )
                }
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                비밀번호 찾기
              </button>
            </div>

            {helperMsg ? (
              <p className="font-body text-body-sm text-light-secondary bg-light-secondary-container px-gutter-md py-gutter-sm rounded-md">
                {helperMsg}
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-gutter-xs w-full inline-flex items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">로그인하기</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-gutter-md">
            <div className="flex-1 h-px bg-light-outline-variant" />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              간편 로그인
            </span>
            <div className="flex-1 h-px bg-light-outline-variant" />
          </div>

          {/* Social / Quick Login */}
          <div className="grid grid-cols-2 gap-gutter-sm">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-gutter-xs py-gutter-md px-gutter-md rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:opacity-90"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                chat_bubble
              </span>
              <span>카카오 로그인</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-gutter-xs py-gutter-md px-gutter-md rounded-md bg-light-surface-container text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span>PASS 인증</span>
            </Link>
          </div>
        </main>

        {/* Sign Up Link */}
        <footer className="mt-6 flex flex-col gap-gutter-sm text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            아직 MEDION 회원이 아니신가요?
            <Link
              href="/signup"
              className="font-label text-label-lg text-light-primary hover:underline ml-1"
            >
              회원가입
            </Link>
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant/80">
            학교 과제 제출용 UI/UX 시연 앱 (실제 인증·의료행위 없음)
          </p>
        </footer>
      </div>
    </div>
  );
}
