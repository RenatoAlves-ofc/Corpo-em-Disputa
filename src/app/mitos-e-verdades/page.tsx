
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { FileQuestion } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

export default function MitosVerdadesPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Mitos e Verdades sobre Emagrecimento"
        subtitle="Desmistificamos crenças populares e promessas milagrosas, com base em evidências."
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <FileQuestion className="h-5 w-5" />
          <AlertTitle>Em Construção</AlertTitle>
          <AlertDescription>
            Esta seção está sendo cuidadosamente preparada e estará disponível em breve, trazendo análises críticas e informações baseadas na ciência.
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser listados os mitos e verdades */}
    </SectionContainer>
  );
}
