
import type { Metadata } from 'next';
import GlossarioClientContent from './glossario-client-content';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Glossário Crítico do Corpo | Corpo em Disputa",
    description: "Desvende termos e conceitos fundamentais sobre corpo, saúde, medicalização e padrões estéticos.",
  };
}

export default function GlossarioPage() {
  return <GlossarioClientContent />;
}

    