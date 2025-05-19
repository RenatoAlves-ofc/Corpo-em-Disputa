import Image from "next/image";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ShieldCheck, Info } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const medications = [
  {
    name: "Semaglutida (Ozempic, Wegovy, Rybelsus)",
    description: "Originalmente para diabetes tipo 2, aprovada também para obesidade. Atua como agonista do receptor GLP-1, aumentando a saciedade e retardando o esvaziamento gástrico.",
    risks: ["Náuseas", "Vômitos", "Diarreia", "Constipação", "Pancreatite (raro)", "Tumores de células C da tireoide (observado em roedores)"],
    regulations: ["Aprovado pela ANVISA, FDA, EMA"],
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "medicine vial"
  },
  {
    name: "Liraglutida (Saxenda, Victoza)",
    description: "Similar à semaglutida, é um agonista do receptor GLP-1. Victoza é para diabetes, Saxenda para obesidade.",
    risks: ["Efeitos gastrointestinais similares à semaglutida", "Risco de pancreatite", "Doença da vesícula biliar"],
    regulations: ["Aprovado pela ANVISA, FDA, EMA"],
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "injection pen"
  },
  {
    name: "Sibutramina",
    description: "Atua no sistema nervoso central, aumentando a saciedade. Seu uso é controverso e restrito em muitos países.",
    risks: ["Aumento da pressão arterial e frequência cardíaca", "Insônia", "Boca seca", "Constipação", "Risco cardiovascular aumentado"],
    regulations: ["Uso restrito no Brasil (ANVISA), banido na UE e EUA"],
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "pills bottle"
  },
  {
    name: "Anfetaminas (Femproporex, Mazindol, Anfepramona)",
    description: "Estimulantes do sistema nervoso central que suprimem o apetite. Potencial de abuso e dependência.",
    risks: ["Dependência", "Ansiedade", "Insônia", "Problemas cardíacos", "Psicose (raro)"],
    regulations: ["Fortemente regulamentados ou banidos em muitos países. ANVISA proíbe a maioria, com exceções específicas e controladas."],
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "capsules medicine"
  },
];

export default function MedicamentosPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Medicamentos para Emagrecer"
        subtitle="Informações detalhadas sobre os principais medicamentos, seus riscos e regulamentações."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {medications.map((med, index) => (
          <AnimatedScrollWrapper key={med.name} delay={index * 0.1}>
            <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
                  <Image
                    src={med.imageSrc}
                    alt={`Imagem ilustrativa de ${med.name}`}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={med.aiHint}
                  />
                </div>
                <CardTitle className="text-2xl">{med.name}</CardTitle>
                <CardDescription>{med.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <h3 className="font-semibold text-lg mb-2 mt-4 text-destructive flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" /> Riscos Potenciais
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {med.risks.map((risk) => (
                    <li key={risk}>{risk}</li>
                  ))}
                </ul>
                <h3 className="font-semibold text-lg mb-2 mt-6 text-green-600 dark:text-green-400 flex items-center">
                  <ShieldCheck className="w-5 h-5 mr-2" /> Regulamentação
                </h3>
                <div className="flex flex-wrap gap-2">
                  {med.regulations.map((reg) => (
                    <Badge key={reg} variant={reg.includes("banido") || reg.includes("restrito") ? "destructive" : "secondary"}>
                      {reg}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground italic flex items-start">
                  <Info size={16} className="mr-2 mt-0.5 shrink-0" />
                  Esta informação não substitui o aconselhamento médico. Consulte sempre um profissional de saúde.
                </p>
              </CardFooter>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg" delay={medications.length * 0.1}>
        <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center">
          <Info className="w-6 h-6 mr-3 text-primary" /> Considerações Importantes
        </h2>
        <p className="text-muted-foreground mb-2">
          A decisão de usar medicamentos para emagrecer deve ser tomada em conjunto com um profissional de saúde qualificado, após uma avaliação cuidadosa dos benefícios e riscos individuais.
        </p>
        <p className="text-muted-foreground mb-2">
          Muitos desses medicamentos são aprovados para condições específicas, como diabetes tipo 2 ou obesidade com comorbidades, e seu uso "off-label" (para fins não aprovados) pode apresentar riscos adicionais.
        </p>
        <p className="text-muted-foreground">
          A automedicação é perigosa. Sempre busque orientação médica. As informações aqui apresentadas são para fins educativos e não constituem recomendação de uso.
        </p>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
