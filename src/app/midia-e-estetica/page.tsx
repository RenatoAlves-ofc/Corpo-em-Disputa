
import type { Metadata } from "next";
import MidiaEsteticaClientContent from "./midia-e-estetica-client-content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Mídia e Padrões Estéticos | Corpo em Disputa",
    description: "Entenda a influência da mídia e redes sociais na percepção corporal e na busca por medicamentos para emagrecer.",
  };
}

export default function MidiaEsteticaPage() {
  return <MidiaEsteticaClientContent />;
}

    