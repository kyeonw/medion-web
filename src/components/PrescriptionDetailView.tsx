"use client";

import ContextualShell from "@/components/ContextualShell";
import { useDemoState } from "@/components/DemoProvider";

export default function PrescriptionDetailView({
  prescriptionId,
}: {
  prescriptionId: string;
}) {
  const { prescriptions, sendPrescriptionToPharmacy } = useDemoState();
  const rx =
    prescriptions.find((p) => p.id === prescriptionId) ?? prescriptions[0];
  const isSent = rx.statusVariant === "success";

  const codeBadge = (
    <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
      {rx.code}
    </span>
  );

  return (
    <ContextualShell
      title="전자처방전 상세"
      backHref="/prescriptions"
      backLabel="처방전 목록으로 돌아가기"
      rightSlot={codeBadge}
      showBottomNav={true}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section items-start">
        {/* Prescription Header Card */}
        <section className="lg:col-span-5 p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span
              className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${
                rx.statusVariant === "warning"
                  ? "bg-warning-container text-on-warning-container"
                  : "bg-success-container text-on-success-container"
              }`}
            >
              {rx.status}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              교부일 {rx.issuedDate}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                환자 성명
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                {rx.patientName}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                처방 의료기관
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                {rx.hospital}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant text-light-on-surface-variant">
            <span className="font-body text-body-sm">
              담당 전문의: {rx.doctorName}
            </span>
            <span className="font-body text-body-sm tabular-nums">
              {rx.expiryText}
            </span>
          </div>
        </section>

        <div className="lg:col-span-7 flex flex-col gap-section">
          {/* Prescribed Medications */}
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface">
              처방 의약품 ({rx.medications.length}종 · 시연 예시)
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {rx.medications.map((med) => (
                <article
                  key={med.name}
                  className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {med.name}
                    </h3>
                    <span className="font-label text-label-md text-light-primary tabular-nums shrink-0">
                      {med.days}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {med.dosage}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Pharmacy Send CTA */}
          <section className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                sendPrescriptionToPharmacy(rx.id, rx.defaultPharmacy)
              }
              className={`w-full inline-flex items-center justify-center gap-gutter-sm py-gutter-md px-gutter-xl rounded-md transition-colors duration-state-change ${
                isSent
                  ? "bg-success text-on-success"
                  : "bg-light-primary text-light-on-primary hover:bg-light-primary-container"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                {isSent ? "check_circle" : "local_pharmacy"}
              </span>
              <span className="font-label text-label-lg">
                {isSent
                  ? `${rx.defaultPharmacy} 전송 완료`
                  : "가까운 약국으로 처방전 전송"}
              </span>
            </button>
            {isSent ? (
              <p className="text-center font-body text-body-sm text-success">
                {rx.defaultPharmacy}으로 전자처방전이 전송되었습니다. (시연용 가상 전송)
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </ContextualShell>
  );
}
