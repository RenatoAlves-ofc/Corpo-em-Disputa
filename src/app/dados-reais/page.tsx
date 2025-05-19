
import type { Metadata } from 'next';
import DadosReaisClientContent from './dados-reais-client-content';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Dados e Evidências | Corpo em Disputa",
    description: "Análise de dados, estudos científicos e estatísticas sobre o uso de medicamentos para emagrecer e seus impactos.",
  };
}

export default function DadosReaisPage() {
  return <DadosReaisClientContent />;
}

    