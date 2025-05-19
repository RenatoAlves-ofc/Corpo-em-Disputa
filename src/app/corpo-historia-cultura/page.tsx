
import type { Metadata } from 'next';
import CorpoHistoriaCulturaClientContent from './corpo-historia-cultura-client-content';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "O Corpo na História e Cultura | Corpo em Disputa",
    description: "Explore como os padrões de beleza e a percepção do corpo mudaram ao longo do tempo e em diferentes culturas.",
  };
}

export default function CorpoHistoriaCulturaPage() {
  return <CorpoHistoriaCulturaClientContent />;
}

    