
import type { Metadata } from 'next';
import MitosVerdadesClientContent from './mitos-e-verdades-client-content';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Mitos e Verdades sobre Emagrecimento | Corpo em Disputa",
    description: "Desmistificando crenças populares sobre perda de peso, dietas e medicamentos com base em evidências.",
  };
}

export default function MitosVerdadesPage() {
  return <MitosVerdadesClientContent />;
}

    