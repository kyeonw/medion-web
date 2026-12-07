"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setErrorMsg("필수 약관에 동의해 주세요.");
      return;
    }
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-light-surface-container-low flex items-center justify-center md:py-10">
      <div className="w-full max-w-md min-h-screen md:min-h-0 bg-light-surface md:rounded-2xl md:border md:border-light-outline-variant md:shadow-sm flex flex-col px-page-margin py-8">
        {/* Contextual Back Header */}
        <header className="flex items-center gap-gutter-sm mb-6">
          <Link
            href="/login"
            aria-label="로그인 화면으로 돌아가기"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              arrow_back
            </span>
          </Link>
          <span className="font-title text-title-lg text-light-on-surface">
            MEDION 회원가입
          </span>
        </header>

        {/* Intro */}
        <div className="flex flex-col gap-gutter-xs mb-6">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            간편하게 가입하고
            <br />
            바로 진료를 시작하세요
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            본인 명의의 정보로 정확한 처방전 발급이 가능합니다.
          </p>
        </div>

        {/* Sign Up Form Card */}
        <main className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                이름
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="실명을 입력해 주세요"
                className="w-full px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                휴대폰 번호
              </span>
              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010-0000-0000"
                className="w-full px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                이메일
              </span>
              <input
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@medion.kr"
                className="w-full px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                비밀번호
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="영문, 숫자 포함 8자 이상"
                className="w-full px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
              />
            </label>

            {/* Terms Checkboxes */}
            <div className="p-gutter-md rounded-lg bg-light-surface-container-low flex flex-col gap-gutter-sm mt-gutter-xs">
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (e.target.checked) setErrorMsg(null);
                  }}
                  className="w-4 h-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
                <span className="font-label text-label-md text-light-on-surface">
                  전체 약관에 동의합니다
                </span>
              </label>
              <div className="pl-6 flex flex-col gap-gutter-xs text-light-on-surface-variant">
                <span className="font-body text-body-sm">
                  [필수] MEDION 이용약관 및 개인정보 처리방침
                </span>
                <span className="font-body text-body-sm">
                  [필수] 비대면 진료 및 민감정보(건강) 수집 동의
                </span>
              </div>
            </div>

            {errorMsg ? (
              <p className="font-body text-body-sm text-light-error">
                {errorMsg}
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-gutter-sm w-full inline-flex items-center justify-center py-gutter-md px-gutter-xl rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">
                가입 완료하고 시작하기
              </span>
            </button>
          </form>
        </main>

        {/* Login Link */}
        <footer className="mt-6 flex flex-col gap-gutter-sm text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            이미 계정이 있으신가요?
            <Link
              href="/login"
              className="font-label text-label-lg text-light-primary hover:underline ml-1"
            >
              로그인
            </Link>
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant/80">
            학교 과제 제출용 UI/UX 시연 앱 (실제 회원가입 정보 저장 없음)
          </p>
        </footer>
      </div>
    </div>
  );
}
