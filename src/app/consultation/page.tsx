"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DOCTORS, PATIENT_PROFILE } from "@/data/medion";

function ConsultationContent() {
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor") || "kim-seoyeon";
  const doctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];

  const [micOff, setMicOff] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "doctor",
      text: "안녕하세요 김민지님, 어제부터 목이 따갑고 미열이 있으시다고요?",
    },
    {
      sender: "patient",
      text: "네, 어제 저녁부터 침 삼킬 때 목이 불편하고 37.6도 정도 열이 있었어요.",
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { sender: "patient", text: trimmed }]);
    setChatInput("");
  };

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface flex flex-col items-center justify-center md:p-6">
      <div className="w-full max-w-md md:max-w-2xl min-h-screen md:min-h-[780px] md:h-[820px] bg-dark-surface-container-lowest md:rounded-2xl md:border md:border-dark-outline-variant md:shadow-2xl flex flex-col relative overflow-hidden">
        {/* Full-bleed Doctor Video Area */}
        <div className="relative flex-1 min-h-screen md:min-h-full flex flex-col justify-between">
          <img
            src={doctor.image}
            alt={`${doctor.name} 화상 진료 화면`}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Top & Bottom Scrims for legibility */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-dark-surface/80 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-dark-surface/90 via-dark-surface/60 to-transparent pointer-events-none" />

          {/* Top Status Bar */}
          <header className="relative z-10 px-page-margin pt-gutter-xl flex items-center justify-between">
            <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface/75 border border-dark-outline-variant">
              <span className="w-2 h-2 rounded-full bg-success" />
              <span className="font-label text-label-md text-dark-on-surface tabular-nums">
                진료 중 · 04:18 (시연 화면)
              </span>
            </div>
            <Link
              href="/appointments"
              aria-label="진료실 최소화"
              className="w-10 h-10 rounded-full bg-dark-surface/75 text-dark-on-surface border border-dark-outline-variant inline-flex items-center justify-center hover:bg-dark-surface-container transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                expand_more
              </span>
            </Link>
          </header>

          {/* Middle Self-View PIP & Optional Demo Chat */}
          <div className="relative z-10 px-page-margin flex flex-col justify-end items-end flex-1 pb-gutter-lg gap-gutter-md">
            {chatOpen ? (
              <div className="w-full max-w-sm rounded-2xl bg-dark-surface/90 border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm backdrop-blur-sm">
                <div className="flex items-center justify-between pb-gutter-xs border-b border-dark-outline-variant">
                  <span className="font-label text-label-md text-dark-on-surface">
                    진료 채팅 (시연용)
                  </span>
                  <button
                    type="button"
                    onClick={() => setChatOpen(false)}
                    aria-label="채팅 닫기"
                    className="text-dark-on-surface-variant hover:text-dark-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      close
                    </span>
                  </button>
                </div>
                <div className="max-h-40 overflow-y-auto flex flex-col gap-gutter-xs">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`px-gutter-md py-gutter-xs rounded-lg font-body text-body-sm max-w-[85%] ${
                        m.sender === "patient"
                          ? "self-end bg-light-primary text-light-on-primary"
                          : "self-start bg-dark-surface-container-high text-dark-on-surface"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={handleSendMessage}
                  className="flex items-center gap-gutter-xs pt-gutter-xs"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="증상 메시지 입력..."
                    className="flex-1 px-gutter-md py-gutter-xs rounded-md bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant font-body text-body-sm outline-none"
                  />
                  <button
                    type="submit"
                    className="px-gutter-md py-gutter-xs rounded-md bg-dark-primary text-dark-on-primary font-label text-label-sm"
                  >
                    전송
                  </button>
                </form>
              </div>
            ) : null}

            <div className="w-28 md:w-32 aspect-[3/4] rounded-xl overflow-hidden border-2 border-light-surface-bright shadow-lg bg-dark-surface-container relative">
              {camOff ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-xs bg-dark-surface-container-high text-dark-on-surface-variant">
                  <span className="material-symbols-outlined text-[24px]">
                    videocam_off
                  </span>
                  <span className="font-label text-label-sm">카메라 꺼짐</span>
                </div>
              ) : (
                <img
                  src={PATIENT_PROFILE.image}
                  alt={`${PATIENT_PROFILE.name}님 내 화면`}
                  className="w-full h-full object-cover"
                />
              )}
              <span className="font-label text-label-sm absolute bottom-2 left-2 px-gutter-sm py-0.5 rounded-full bg-dark-surface/75 text-dark-on-surface">
                나
              </span>
            </div>
          </div>

          {/* Bottom Doctor Info & Call Controls */}
          <footer className="relative z-10 px-page-margin pb-8 flex flex-col gap-gutter-md">
            {/* Doctor Overlay Info */}
            <div className="px-gutter-lg py-gutter-md rounded-xl bg-dark-surface/90 border border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-title text-title-lg text-dark-on-surface">
                  {doctor.name}
                </h1>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {doctor.hospital} · 비대면 화상 진료
                </p>
              </div>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shrink-0">
                HD 연결 양호
              </span>
            </div>

            {/* Interactive Call Controls */}
            <div className="p-gutter-md rounded-2xl bg-dark-surface-container/90 border border-dark-outline-variant grid grid-cols-4 gap-gutter-sm items-center">
              <button
                type="button"
                onClick={() => setMicOff((prev) => !prev)}
                className="flex flex-col items-center gap-gutter-xs py-gutter-sm rounded-xl text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center ${
                    micOff ? "bg-light-error" : "bg-dark-surface-container-high"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    {micOff ? "mic_off" : "mic"}
                  </span>
                </span>
                <span className="font-label text-label-sm">
                  {micOff ? "음소거" : "마이크"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCamOff((prev) => !prev)}
                className="flex flex-col items-center gap-gutter-xs py-gutter-sm rounded-xl text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center ${
                    camOff ? "bg-light-error" : "bg-dark-surface-container-high"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    {camOff ? "videocam_off" : "videocam"}
                  </span>
                </span>
                <span className="font-label text-label-sm">카메라</span>
              </button>

              <button
                type="button"
                onClick={() => setChatOpen((prev) => !prev)}
                className="flex flex-col items-center gap-gutter-xs py-gutter-sm rounded-xl text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center ${
                    chatOpen
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-dark-surface-container-high"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    chat_bubble
                  </span>
                </span>
                <span className="font-label text-label-sm">진료 채팅</span>
              </button>

              <Link
                href="/appointments"
                className="flex flex-col items-center gap-gutter-xs py-gutter-sm rounded-xl text-light-on-error hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="w-11 h-11 rounded-full bg-light-error flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    call_end
                  </span>
                </span>
                <span className="font-label text-label-sm text-dark-on-surface">
                  진료 종료
                </span>
              </Link>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function ConsultationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-dark-surface text-dark-on-surface flex items-center justify-center font-body text-body-md">
          화상 진료실을 준비하는 중입니다...
        </div>
      }
    >
      <ConsultationContent />
    </Suspense>
  );
}
