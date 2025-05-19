
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { GalleryVerticalEnd } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

export default function CorpoHistoriaCulturaPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="O Corpo na História e Cultura"
        subtitle="Uma exploração de como os padrões de beleza e a percepção do corpo mudaram ao longo do tempo e em diferentes culturas."
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <GalleryVerticalEnd className="h-5 w-5" />
          <AlertTitle>Em Construção</AlertTitle>
          <AlertDescription>
            Esta seção está sendo cuidadosamente preparada e estará disponível em breve, oferecendo uma perspectiva histórica e cultural sobre nossos corpos.
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser apresentados os conteúdos sobre história e cultura */}
    </SectionContainer>
  );
}
