import { notFound } from "next/navigation";
import PrescriptionDetailView from "@/components/PrescriptionDetailView";
import { PRESCRIPTIONS } from "@/data/medion";

export function generateStaticParams() {
  return PRESCRIPTIONS.map((rx) => ({ id: rx.id }));
}

export default async function PrescriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exists = PRESCRIPTIONS.some((rx) => rx.id === id);

  if (!exists) {
    notFound();
  }

  return <PrescriptionDetailView prescriptionId={id} />;
}
