import Image from "next/image";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote, Users, TrendingUp, AlertTriangle } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const topics = [
  {
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    title: "A Ascensão dos 'Corpos Instagramáveis'",
    content: "As redes sociais popularizaram um ideal de corpo muitas vezes inatingível, editado e filtrado. Influenciadores digitais, mesmo sem formação na área da saúde, frequentemente promovem dietas restritivas, exercícios exaustivos e, por vezes, o uso indiscriminado de medicamentos para emagrecer. Essa cultura pode gerar comparação social, baixa autoestima e busca por soluções rápidas e perigosas.",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "social media feed"
  },
  {
    icon: <AlertTriangle className="w-8 h-8 text-destructive" />,
    title: "Desinformação e Riscos Amplificados",
    content: "A velocidade com que a informação (e desinformação) se espalha online é um grande desafio. Casos de 'antes e depois' milagrosos, dietas da moda sem embasamento científico e a promoção de medicamentos sem alerta para os riscos são comuns. É crucial desenvolver um olhar crítico e buscar fontes confiáveis antes de adotar qualquer prática divulgada online.",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "warning sign"
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Pressão Estética e Saúde Mental",
    content: "A constante exposição a padrões de beleza irreais contribui para o aumento da insatisfação corporal, podendo desencadear ou agravar transtornos alimentares (anorexia, bulimia, compulsão alimentar) e outros problemas de saúde mental como ansiedade e depressão. A busca incessante pelo 'corpo perfeito' pode levar à medicalização da aparência, onde questões que poderiam ser abordadas com mudanças de estilo de vida e aceitação corporal são tratadas como problemas médicos que exigem intervenção farmacológica.",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "person sad"
  },
  {
    icon: <Quote className="w-8 h-8 text-primary" />,
    title: "Gordofobia Estrutural e Medicalização",
    content: "A gordofobia, preconceito contra pessoas gordas, está presente em diversas esferas da sociedade, incluindo a médica. Muitas vezes, o peso é visto como o principal indicador de saúde, ignorando outros fatores. Essa visão pode levar à pressão para o emagrecimento a qualquer custo, inclusive com o uso de medicamentos, sem considerar a saúde integral do indivíduo e os aspectos psicossociais envolvidos.",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "scales justice"
  }
];

export default function MidiaEsteticaPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Mídia, Estética e Pressão Social"
        subtitle="Como as narrativas sobre corpo e beleza nos afetam e a medicalização da aparência."
      />

      <div className="space-y-12">
        {topics.map((topic, index) => (
          <AnimatedScrollWrapper key={topic.title} delay={index * 0.15}>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
              <div className="md:flex">
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <Image
                    src={topic.imageSrc}
                    alt={`Ilustração para ${topic.title}`}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64 md:h-full"
                    data-ai-hint={topic.aiHint}
                  />
                </div>
                <div className={`md:w-1/2 p-6 md:p-8 flex flex-col justify-center ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="mb-4">{topic.icon}</div>
                  <h2 className="text-2xl font-semibold mb-3 text-foreground">{topic.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{topic.content}</p>
                </div>
              </div>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg" delay={topics.length * 0.15}>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Reflexão Necessária</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto">
            É fundamental questionar os padrões impostos e cultivar uma relação mais saudável e gentil com nossos corpos. A busca por saúde deve ser integral, considerando bem-estar físico, mental e social, e não apenas a adequação a um ideal estético.
          </p>
          <div className="mt-6 text-center">
            <span className="italic text-primary">"A beleza real reside na diversidade e na aceitação."</span>
          </div>
        </CardContent>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
