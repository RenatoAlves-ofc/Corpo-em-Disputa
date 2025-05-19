
import type { Metadata } from 'next';
import HomePageClientContent from './home-page-client-content';

export async function generateMetadata(): Promise<Metadata> {
  // TODO: Consider how to make this dynamic with i18n for server components if needed
  // For now, it uses static PT text as per previous step.
  return {
    title: "Corpo em Disputa | Início",
    description: "Explore criticamente o uso de medicamentos para emagrecer, seus impactos na saúde, influência da mídia e padrões estéticos contemporâneos. Um portal informativo e reflexivo.",
  };
}

export default function HomePage() {
  return <HomePageClientContent />;
}

    