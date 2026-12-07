import { notFound } from "next/navigation";
import DoctorProfileView from "@/components/DoctorProfileView";
import { DOCTORS } from "@/data/medion";

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ id: doc.id }));
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doctor = DOCTORS.find((doc) => doc.id === id);

  if (!doctor) {
    notFound();
  }

  return <DoctorProfileView doctor={doctor} />;
}
