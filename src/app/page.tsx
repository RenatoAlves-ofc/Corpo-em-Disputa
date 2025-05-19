import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, MessageSquareText, Pill, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const features = [
  {
    icon: <Pill className="w-8 h-8 mb-4 text-primary" />,
    title: "Medicamentos Sob Lupa",
    description: "Explore os tipos, riscos e regulamentações de medicamentos para emagrecer.",
    href: "/medicamentos",
    aiHint: "pills medication"
  },
  {
    icon: <Tv className="w-8 h-8 mb-4 text-primary" />,
    title: "Mídia e Padrões Estéticos",
    description: "Analise a influência da mídia e redes sociais na percepção corporal.",
    href: "/midia-e-estetica",
    aiHint: "social media"
  },
  {
    icon: <MessageSquareText className="w-8 h-8 mb-4 text-primary" />,
    title: "Depoimentos Reais",
    description: "Leia relatos de quem vivenciou o uso desses medicamentos.",
    href: "/depoimentos",
    aiHint: "people talking"
  },
  {
    icon: <FileText className="w-8 h-8 mb-4 text-primary" />,
    title: "Dados e Evidências",
    description: "Acesse estatísticas e estudos científicos sobre o tema.",
    href: "/dados-reais",
    aiHint: "charts data"
  },
  {
    icon: <BookOpen className="w-8 h-8 mb-4 text-primary" />,
    title: "Fontes e Referências",
    description: "Consulte as fontes que embasam nosso conteúdo.",
    href: "/referencias",
    aiHint: "books library"
  },
];

export default function HomePage() {
  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-secondary dark:bg-card">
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
              delay={0.1 * (index % 3)} // Stagger animation for rows
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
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
      
      <SectionContainer className="bg-secondary dark:bg-card">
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
            alt="Imagem representando o conceito de 'Corpo em Disputa'" 
            width={400} 
            height={400}
            className="mt-8 rounded-lg shadow-lg mx-auto group-hover-scale-102"
            data-ai-hint="conceptual health"
          />
        </div>
         </AnimatedScrollWrapper>
      </SectionContainer>
    </>
  );
}
