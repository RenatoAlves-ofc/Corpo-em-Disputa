
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { BookOpenText } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

export default function GlossarioPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Glossário Crítico do Corpo"
        subtitle="Entenda termos chave como 'medicalização', 'gordofobia', 'cultura da dieta' e outros conceitos importantes para a discussão."
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <BookOpenText className="h-5 w-5" />
          <AlertTitle>Em Construção</AlertTitle>
          <AlertDescription>
            Esta seção está sendo cuidadosamente preparada e estará disponível em breve com definições claras e acessíveis para enriquecer seu entendimento.
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser listados os termos do glossário */}
    </SectionContainer>
  );
}
