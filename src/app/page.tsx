
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical, MonitorSmartphone, BarChart3, BookOpenText, FileQuestion, GalleryVerticalEnd } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const features = [
  {
    icon: <FlaskConical className="w-10 h-10 mb-4 text-primary" />,
    title: "Medicamentos Sob Lupa",
    description: "Explore os tipos, riscos e regulações dos medicamentos usados para emagrecer.",
    href: "/medicamentos",
    aiHint: "science lab"
  },
  {
    icon: <MonitorSmartphone className="w-10 h-10 mb-4 text-primary" />,
    title: "Mídia e Padrões Estéticos",
    description: "Entenda como a mídia e as redes sociais influenciam a percepção do corpo e a busca por medicamentos.",
    href: "/midia-e-estetica",
    aiHint: "social media influencer"
  },
  {
    icon: <BarChart3 className="w-10 h-10 mb-4 text-primary" />,
    title: "Dados e Evidências",
    description: "Veja o que dizem as pesquisas científicas e os números mais recentes sobre o tema.",
    href: "/dados-reais",
    aiHint: "scientific charts"
  },
  {
    icon: <BookOpenText className="w-10 h-10 mb-4 text-primary" />,
    title: "Glossário Crítico do Corpo",
    description: "Entenda termos chave como 'medicalização', 'gordofobia', 'cultura da dieta' e outros conceitos importantes.",
    href: "/glossario",
    aiHint: "knowledge definitions"
  },
  {
    icon: <FileQuestion className="w-10 h-10 mb-4 text-primary" />,
    title: "Mitos e Verdades",
    description: "Desmistificamos crenças populares e promessas milagrosas sobre emagrecimento e dietas.",
    href: "/mitos-e-verdades",
    aiHint: "question mark truth"
  },
  {
    icon: <GalleryVerticalEnd className="w-10 h-10 mb-4 text-primary" />,
    title: "O Corpo na História e Cultura",
    description: "Explore como os padrões de beleza e a percepção corporal mudaram ao longo do tempo.",
    href: "/corpo-historia-cultura",
    aiHint: "history art body"
  },
];

export default function HomePage() {
  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-background dark:bg-card">
        <AnimatedScrollWrapper animation="translate-y-up">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            Corpo em Disputa
          </h1>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            Uma plataforma para explorar criticamente o uso de medicamentos para emagrecer e seus complexos impactos na saúde, nas dinâmicas sociais e nos padrões estéticos contemporâneos.
          </p>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="fade-in" delay={0.2}>
          <Button asChild size="lg" className="mt-10 hover-scale-103">
            <Link href="/medicamentos">
              Comece a Explorar <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </AnimatedScrollWrapper>
      </SectionContainer>

      <SectionContainer>
        <AnimatedScrollWrapper animation="translate-y-up">
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl mb-12">
            Navegue Pelas Seções
          </h2>
        </AnimatedScrollWrapper>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <AnimatedScrollWrapper 
              key={feature.title} 
              animation="fade-in" 
              delay={0.1 * index} 
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
                <CardHeader className="items-center text-center md:items-start md:text-left">
                  {feature.icon}
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center md:text-left">
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full hover-scale-103">
                    <Link href={feature.href}>
                      Saiba Mais <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
      </SectionContainer>
      
      <SectionContainer className="bg-background dark:bg-card"> {/* Updated from bg-secondary to bg-background */}
         <AnimatedScrollWrapper animation="fade-in">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nosso Compromisso
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            "Corpo em Disputa" é um espaço dedicado à informação crítica e consciente. Não promovemos nem desaconselhamos o uso de medicamentos, mas buscamos oferecer um panorama abrangente e baseado em evidências para que você possa formar sua própria opinião. Nosso conteúdo é apenas para fins informativos e não substitui o aconselhamento médico profissional.
          </p>
           <Image 
            src="https://i.ibb.co/1f6Zn4By/corpo-em-disputa.png" 
            alt="Imagem conceitual abstrata representando a complexidade do corpo e saúde" 
            width={400} 
            height={400}
            className="mt-8 rounded-lg shadow-lg mx-auto group-hover-scale-102"
            data-ai-hint="conceptual health diversity"
          />
        </div>
         </AnimatedScrollWrapper>
      </SectionContainer>
    </>
  );
}
