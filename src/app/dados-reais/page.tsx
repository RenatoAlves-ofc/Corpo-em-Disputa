
"use client";

import { useEffect } from 'react';
import type { Metadata } from 'next';
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { ArticleSummaryCard } from "@/components/sections/dados-reais/article-summary-card";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

interface SampleArticle {
  id: string;
  titleKey: string;
  sourceKey: string;
  year: number;
  link: string;
  content: string; // Content is not translated as it's for AI summary
  aiHint: string;
}

// Sample articles with keys for translation
// In a real app, this data might come from a CMS or backend and be pre-translated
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

export default function DadosReaisPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('dadosReais.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('dadosReais.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  const translatedArticles = sampleArticlesData.map(article => ({
    ...article,
    title: t(article.titleKey),
    source: t(article.sourceKey),
  }));

  return (
    <SectionContainer>
      <PageHeader
        title={t('dadosReais.page.title')}
        subtitle={t('dadosReais.page.subtitle')}
      />

      <AnimatedScrollWrapper>
        <Alert className="mb-10 bg-secondary dark:bg-card">
          <Info className="h-5 w-5" />
          <AlertTitle>{t('dadosReais.alert.title')}</AlertTitle>
          <AlertDescription>
            {t('dadosReais.alert.description')}
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>

      <div className="grid md:grid-cols-2 gap-8">
        {translatedArticles.map((article, index) => (
          <AnimatedScrollWrapper key={article.id} delay={index * 0.1}>
            <ArticleSummaryCard article={article} />
          </AnimatedScrollWrapper>
        ))}
      </div>
       <AnimatedScrollWrapper className="mt-12 p-6 bg-background border rounded-lg" delay={sampleArticlesData.length * 0.1}>
        <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center">
          <Info className="w-6 h-6 mr-3 text-primary" /> {t('dadosReais.criticalAnalysis.title')}
        </h2>
        <p className="text-muted-foreground mb-2">
          {t('dadosReais.criticalAnalysis.paragraph1')}
        </p>
        <p className="text-muted-foreground">
          {t('dadosReais.criticalAnalysis.paragraph2')}
        </p>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}

    