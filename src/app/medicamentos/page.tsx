
import type { Metadata } from "next";
import MedicamentosClientContent from "./medicamentos-client-content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Medicamentos Sob Lupa | Corpo em Disputa",
    description: "Explore os tipos, riscos, eficácia e regulações dos principais medicamentos utilizados para emagrecimento.",
  };
}

export default function MedicamentosPage() {
  return <MedicamentosClientContent />;
}

    