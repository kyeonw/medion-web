"use client";

import React, { createContext, useContext, useState } from "react";
import {
  INITIAL_APPOINTMENTS,
  PRESCRIPTIONS,
  type AppointmentItem,
  type Prescription,
} from "@/data/medion";

interface DemoContextValue {
  appointments: AppointmentItem[];
  prescriptions: Prescription[];
  favoriteDoctorIds: string[];
  addAppointment: (item: AppointmentItem) => void;
  cancelAppointment: (id: string) => void;
  toggleFavoriteDoctor: (doctorId: string) => void;
  sendPrescriptionToPharmacy: (id: string, pharmacyName?: string) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] =
    useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [prescriptions, setPrescriptions] =
    useState<Prescription[]>(PRESCRIPTIONS);
  const [favoriteDoctorIds, setFavoriteDoctorIds] = useState<string[]>([]);

  const addAppointment = (item: AppointmentItem) => {
    setAppointments((prev) => [item, ...prev]);
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id
          ? { ...apt, status: "cancelled", badgeText: "예약 취소" }
          : apt
      )
    );
  };

  const toggleFavoriteDoctor = (doctorId: string) => {
    setFavoriteDoctorIds((prev) =>
      prev.includes(doctorId)
        ? prev.filter((id) => id !== doctorId)
        : [...prev, doctorId]
    );
  };

  const sendPrescriptionToPharmacy = (id: string, pharmacyName?: string) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === id
          ? {
              ...rx,
              status: "약국 전송 완료",
              statusVariant: "success",
              defaultPharmacy: pharmacyName || rx.defaultPharmacy,
              summarySubtext: `발급일 ${rx.issuedDate} · ${
                pharmacyName || rx.defaultPharmacy
              } 전송됨`,
            }
          : rx
      )
    );
  };

  return (
    <DemoContext.Provider
      value={{
        appointments,
        prescriptions,
        favoriteDoctorIds,
        addAppointment,
        cancelAppointment,
        toggleFavoriteDoctor,
        sendPrescriptionToPharmacy,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemoState must be used within DemoProvider");
  }
  return ctx;
}
