
"use client";

import { useEffect } from 'react';
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { ArticleSummaryCard } from "@/components/sections/dados-reais/article-summary-card";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, BarChartHorizontalBig, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

interface SampleArticle {
  id: string;
  titleKey: string;
  sourceKey: string;
  year: number;
  link: string;
  content: string;
  aiHint: string;
}

const sampleArticlesData: SampleArticle[] = [
  {
    id: "1",
    titleKey: "dadosReais.sampleArticles.article1.title",
    sourceKey: "dadosReais.sampleArticles.article1.source",
    year: 2023,
    link: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    content: "A obesidade global quase triplicou desde 1975. Em 2022, mais de 1 bilhão de pessoas viviam com obesidade – 650 milhões de adultos, 340 milhões de adolescentes e 39 milhões de crianças. Este número continua a crescer. A OMS estima que até 2025, aproximadamente 167 milhões de pessoas – adultos e crianças – se tornarão menos saudáveis porque estão acima do peso ou obesas. O sobrepeso e a obesidade são definidos como acumulação anormal ou excessiva de gordura que apresenta risco à saúde. Um índice de massa corporal (IMC) acima de 25 é considerado sobrepeso, e acima de 30 é obesidade. A questão é complexa, com muitos fatores contribuintes, incluindo mudanças nos padrões alimentares e de atividade física, fatores genéticos e socioeconômicos.",
    aiHint: "world map health"
  },
  {
    id: "2",
    titleKey: "dadosReais.sampleArticles.article2.title",
    sourceKey: "dadosReais.sampleArticles.article2.source",
    year: 2022,
    link: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(21)00213-0/fulltext",
    content: "Um estudo publicado no The Lancet em 2022 demonstrou a eficácia da semaglutida no tratamento da obesidade. Pacientes que receberam semaglutida subcutânea semanalmente, juntamente com intervenção no estilo de vida, alcançaram uma redução média de peso corporal de 14,9% em 68 semanas, em comparação com 2,4% no grupo placebo. Os efeitos colaterais mais comuns foram gastrointestinais, geralmente transitórios e de gravidade leve a moderada. O estudo STEP 1 (Semaglutide Treatment Effect in People with Obesity) envolveu 1961 adultos com IMC de 30 ou mais, sem diabetes.",
    aiHint: "scientific graph"
  },
  {
    id: "3",
    titleKey: "dadosReais.sampleArticles.article3.title",
    sourceKey: "dadosReais.sampleArticles.article3.source",
    year: 2024,
    link: "https://www.gov.br/anvisa/pt-br",
    content: "A ANVISA continua monitorando ativamente a segurança e eficácia dos medicamentos para perda de peso disponíveis no Brasil. Em 2024, novas diretrizes foram emitidas para a prescrição de certos agonistas do GLP-1, enfatizando a necessidade de acompanhamento médico rigoroso e a notificação de eventos adversos. A agência também reforçou a fiscalização sobre a venda irregular e a publicidade enganosa desses produtos, especialmente em canais online. A importação de medicamentos não registrados no Brasil para fins de emagrecimento permanece proibida, visando proteger a saúde pública.",
    aiHint: "government building"
  },
   {
    id: "4",
    titleKey: "dadosReais.sampleArticles.article4.title",
    sourceKey: "dadosReais.sampleArticles.article4.source",
    year: 2023,
    link: "https://www.ncbi.nlm.nih.gov/pmc/",
    content: "Uma meta-análise de estudos publicados até 2023, disponível no PubMed Central, revelou uma correlação significativa entre o uso de mídias sociais e a insatisfação com a imagem corporal, especialmente entre adolescentes e jovens adultos. A exposição frequente a imagens idealizadas e a comparação social foram identificadas como principais fatores de risco. Alguns estudos também apontam para uma ligação entre o uso intenso de mídias sociais e a maior propensão a considerar intervenções para perda de peso, incluindo o uso de medicamentos, sem a devida orientação profissional. A necessidade de literacia digital em saúde é cada vez mais premente.",
    aiHint: "teenager phone"
  }
];

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  console.warn(`[DadosReaisClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};

export default function DadosReaisClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Pass keys to ArticleSummaryCard for it to handle translations
  const articlesForCard = sampleArticlesData.map(article => ({
    ...article,
    // title and source are no longer needed here, as keys are passed
  }));

  return (
    <SectionContainer>
      <PageHeader
        title={<><BarChartHorizontalBig className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.page.title', t) }} /> 📊</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.page.subtitle', t) }} />}
      />

      <AnimatedScrollWrapper>
        <Alert className="mb-10 bg-block-blue dark:bg-block-blue shadow-md">
          <Info className="h-5 w-5 text-primary" />
          <AlertTitle className="font-semibold text-primary">
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.alert.title', t) }} />
          </AlertTitle>
          <AlertDescription className="text-foreground/80">
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.alert.description', t) }} />
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>

      <div className="grid md:grid-cols-2 gap-8">
        {articlesForCard.map((article, index) => ( // Use articlesForCard
          <AnimatedScrollWrapper key={article.id} delay={index * 0.1}>
            <ArticleSummaryCard article={article} />
          </AnimatedScrollWrapper>
        ))}
      </div>
       <AnimatedScrollWrapper className="mt-12 p-6 bg-block-pink dark:bg-block-pink rounded-lg shadow-md" delay={sampleArticlesData.length * 0.1}>
        <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center">
          <CheckCircle className="w-7 h-7 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.criticalAnalysis.title', t) }} />
        </h2>
        <p className="text-muted-foreground mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.criticalAnalysis.paragraph1', t) }} />
        <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.criticalAnalysis.paragraph2', t) }} />
        <blockquote className="mt-4 pl-4 border-l-4 border-primary italic text-muted-foreground">
           <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.criticalAnalysis.quote', t) }} />
        </blockquote>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
