
import type { Metadata } from "next";
import ReferenciasClientContent from "./referencias-client-content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Fontes e Referências | Corpo em Disputa",
    description: "Consulte as fontes científicas, institucionais e jornalísticas que embasam o conteúdo deste site.",
  };
}

export default function ReferenciasPage() {
  return <ReferenciasClientContent />;
}

    