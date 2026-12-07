export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  image: string;
  rating: string;
  reviewCount: number;
  consultationCount: number;
  experienceYears: number;
  availabilityBadge: string;
  isInstant: boolean;
  homeBadge: string;
  shortDescription: string;
  feeText: string;
  feeNumber: string;
  tags: string[];
  bio: string;
  education: string;
  currentRole: string;
  hours: string;
}

export interface PrescriptionMedication {
  name: string;
  days: string;
  dosage: string;
}

export interface Prescription {
  id: string;
  code: string;
  hospital: string;
  doctorName: string;
  issuedDate: string;
  status: string;
  statusVariant: "warning" | "success";
  summarySubtext: string;
  patientName: string;
  expiryText: string;
  medications: PrescriptionMedication[];
  defaultPharmacy: string;
}

export interface AppointmentItem {
  id: string;
  status: "upcoming" | "completed" | "cancelled";
  doctorId: string;
  doctorName: string;
  doctorImage: string;
  hospital: string;
  subtitle: string;
  badgeText: string;
  dateTimeText?: string;
  feeText?: string;
  note?: string;
  prescriptionId?: string;
}

export const PATIENT_PROFILE = {
  name: "김민지",
  ageText: "만 30세",
  email: "minji.kim@medion.kr",
  phone: "010-4829-1930",
  image: "/images/patient-minji.jpg",
  cardLabel: "현대카드 4821",
  defaultPharmacy: "메디온 온누리약국",
};

export const DOCTORS: Doctor[] = [
  {
    id: "kim-seoyeon",
    name: "김서연 전문의",
    specialty: "내과",
    hospital: "서울메디온 내과",
    image: "/images/doctor-seoyeon.jpg",
    rating: "4.9",
    reviewCount: 328,
    consultationCount: 328,
    experienceYears: 10,
    availabilityBadge: "즉시 진료 가능",
    isInstant: true,
    homeBadge: "즉시 가능",
    shortDescription:
      "감기, 급성 위장염, 만성질환 처방 및 일반 내과 진료를 꼼꼼하게 봐드립니다.",
    feeText: "진료비 5,000원",
    feeNumber: "5,000원",
    tags: ["감기 · 발열", "급성 위장염", "만성질환 약 처방", "건강검진 상담"],
    bio: "환자분의 증상을 끝까지 경청하고, 불필요한 약물 없이 꼭 필요한 치료와 복약 지도를 제공합니다.",
    education: "서울대학교 의과대학 졸업 · 내과 전문의",
    currentRole: "현) 서울메디온 내과 대표원장",
    hours: "평일 09:00 – 19:00 · 토요일 09:00 – 14:00",
  },
  {
    id: "lee-junho",
    name: "이준호 전문의",
    specialty: "이비인후과",
    hospital: "연세맑은 이비인후과",
    image: "/images/doctor-junho.jpg",
    rating: "4.8",
    reviewCount: 214,
    consultationCount: 214,
    experienceYears: 12,
    availabilityBadge: "즉시 진료 가능",
    isInstant: true,
    homeBadge: "즉시 가능",
    shortDescription:
      "알레르기 비염, 인후통, 기침 및 중이염 등 호흡기 증상을 신속히 진단합니다.",
    feeText: "진료비 5,000원",
    feeNumber: "5,000원",
    tags: ["알레르기 비염", "인후통 · 기침", "급성 중이염", "축농증 상담"],
    bio: "계절성 비염과 호흡기 질환을 환자의 생활 패턴에 맞춰 정확하고 친절하게 안내합니다.",
    education: "연세대학교 의과대학 졸업 · 이비인후과 전문의",
    currentRole: "현) 연세맑은 이비인후과 원장",
    hours: "평일 09:30 – 18:30 · 토요일 09:30 – 13:30",
  },
  {
    id: "park-jiyeon",
    name: "박지연 전문의",
    specialty: "피부과",
    hospital: "더마케어 피부과",
    image: "/images/doctor-jiyeon.jpg",
    rating: "4.9",
    reviewCount: 189,
    consultationCount: 189,
    experienceYears: 8,
    availabilityBadge: "오후 3:00 예약",
    isInstant: false,
    homeBadge: "오후 3:00",
    shortDescription:
      "여드름, 두드러기, 아토피 및 피부 트러블 사진 첨부 비대면 상담 전문입니다.",
    feeText: "진료비 6,000원",
    feeNumber: "6,000원",
    tags: ["여드름 · 트러블", "두드러기 · 가려움", "아토피 피부염", "접촉성 피부염"],
    bio: "피부 상태 사진과 생활 습관을 함께 살펴 자극이 적은 맞춤 외용제·복약 처방을 돕습니다.",
    education: "고려대학교 의과대학 졸업 · 피부과 전문의",
    currentRole: "현) 더마케어 피부과 원장",
    hours: "평일 10:00 – 19:00 · 토요일 10:00 – 14:00",
  },
  {
    id: "choi-minsu",
    name: "최민수 전문의",
    specialty: "가정의학과",
    hospital: "다온 가정의학과",
    image: "/images/doctor-minsu.jpg",
    rating: "4.7",
    reviewCount: 412,
    consultationCount: 412,
    experienceYears: 14,
    availabilityBadge: "즉시 진료 가능",
    isInstant: true,
    homeBadge: "오후 3:00",
    shortDescription:
      "피로 회복, 수면 장애, 건강검진 결과 상담 및 상비약 처방을 진행합니다.",
    feeText: "진료비 4,900원",
    feeNumber: "4,900원",
    tags: ["만성 피로", "수면 장애 상담", "건강검진 해석", "가정 상비약"],
    bio: "온 가족의 건강 주치의로서 일상 속 작은 증상부터 검진 결과 해석까지 알기 쉽게 설명합니다.",
    education: "성균관대학교 의과대학 졸업 · 가정의학과 전문의",
    currentRole: "현) 다온 가정의학과 대표원장",
    hours: "평일 09:00 – 18:00 · 토요일 09:00 – 13:00",
  },
];

export const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: "apt-upcoming-1",
    status: "upcoming",
    doctorId: "kim-seoyeon",
    doctorName: "김서연 전문의",
    doctorImage: "/images/doctor-seoyeon.jpg",
    hospital: "서울메디온 내과",
    subtitle: "서울메디온 내과 · 비대면 화상 진료",
    badgeText: "진료 확정",
    dateTimeText: "2026.12.07 (월) 오후 2:30",
    feeText: "5,000원",
  },
  {
    id: "apt-completed-1",
    status: "completed",
    doctorId: "kim-seoyeon",
    doctorName: "김서연 전문의",
    doctorImage: "/images/doctor-seoyeon.jpg",
    hospital: "서울메디온 내과",
    subtitle: "서울메디온 내과 · 2026.12.05",
    badgeText: "진료 완료",
    note: "급성 인후염 진료 · 전자처방전 발급 완료",
    prescriptionId: "MD-20261205",
  },
  {
    id: "apt-completed-2",
    status: "completed",
    doctorId: "lee-junho",
    doctorName: "이준호 전문의",
    doctorImage: "/images/doctor-junho.jpg",
    hospital: "연세맑은 이비인후과",
    subtitle: "연세맑은 이비인후과 · 2026.11.19",
    badgeText: "진료 완료",
    note: "알레르기 비염 상담 · 약국 조제 완료",
    prescriptionId: "MD-20261119",
  },
];

export const PRESCRIPTIONS: Prescription[] = [
  {
    id: "MD-20261205",
    code: "#MD-20261205",
    hospital: "서울메디온 내과",
    doctorName: "김서연",
    issuedDate: "2026.12.05",
    status: "약국 전송 대기",
    statusVariant: "warning",
    summarySubtext: "발급일 2026.12.05 · 의약품 3종",
    patientName: "김민지 (만 30세)",
    expiryText: "사용기간: 교부일로부터 7일",
    defaultPharmacy: "메디온 온누리약국",
    medications: [
      {
        name: "세프디니르캡슐 100mg",
        days: "3일분",
        dosage: "1회 1캡슐 · 1일 3회 식후 30분 복용 (항생제)",
      },
      {
        name: "아세트아미노펜정 500mg",
        days: "3일분",
        dosage: "1회 1정 · 1일 3회 발열 또는 통증 시 복용 (해열진통제)",
      },
      {
        name: "레바미피드정 100mg",
        days: "3일분",
        dosage: "1회 1정 · 1일 3회 식후 30분 복용 (위점막 보호제)",
      },
    ],
  },
  {
    id: "MD-20261119",
    code: "#MD-20261119",
    hospital: "연세맑은 이비인후과",
    doctorName: "이준호",
    issuedDate: "2026.11.19",
    status: "조제 완료",
    statusVariant: "success",
    summarySubtext: "발급일 2026.11.19 · 메디온 온누리약국",
    patientName: "김민지 (만 30세)",
    expiryText: "조제 완료 · 메디온 온누리약국",
    defaultPharmacy: "메디온 온누리약국",
    medications: [
      {
        name: "세티리진염산염정 10mg",
        days: "5일분",
        dosage: "1회 1정 · 1일 1회 취침 전 복용 (항히스타민제)",
      },
      {
        name: "모메타손푸로에이트 비강분무액",
        days: "14일분",
        dosage: "1일 1회 양쪽 비강에 각 2회 분무 (비염 치료제)",
      },
    ],
  },
  {
    id: "MD-20261004",
    code: "#MD-20261004",
    hospital: "더마케어 피부과",
    doctorName: "박지연",
    issuedDate: "2026.10.04",
    status: "조제 완료",
    statusVariant: "success",
    summarySubtext: "발급일 2026.10.04 · 강남바른약국",
    patientName: "김민지 (만 30세)",
    expiryText: "조제 완료 · 강남바른약국",
    defaultPharmacy: "강남바른약국",
    medications: [
      {
        name: "데소나이드 로션 0.05%",
        days: "7일분",
        dosage: "1일 2회 환부에 얇게 도포 (외용 피부염 치료제)",
      },
      {
        name: "펙소페나딘염산염정 120mg",
        days: "7일분",
        dosage: "1회 1정 · 1일 1회 식전 복용 (가려움증 완화)",
      },
    ],
  },
];
