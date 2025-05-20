
import type { Metadata } from 'next';
import PoliticaDeUsoClientContent from './politica-de-uso-client-content';

export async function generateMetadata(): Promise<Metadata> {
  // TODO: Internationalize metadata if required for SSR
  return {
    title: "Política de Uso | Corpo em Disputa",
    description: "Conheça os termos e condições de uso do site Corpo em Disputa.",
  };
}

export default function PoliticaDeUsoPage() {
  return <PoliticaDeUsoClientContent />;
}
