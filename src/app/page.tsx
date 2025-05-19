
"use client"; // Required because we are using hooks (useLanguage, useClient)

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical, MonitorSmartphone, BarChart3, BookOpenText, FileQuestion, GalleryVerticalEnd } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context"; // Added
import { useEffect } from "react"; // Added for dynamic metadata
import type { Metadata } from "next"; // Added for dynamic metadata

interface FeatureConfig {
  icon: JSX.Element;
  titleKey: string;
  descriptionKey: string;
  href: string;
  aiHint: string;
}

const featureConfigs: FeatureConfig[] = [
  {
    icon: <FlaskConical className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.medications.title",
    descriptionKey: "features.medications.description",
    href: "/medicamentos",
    aiHint: "science lab"
  },
  {
    icon: <MonitorSmartphone className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.media.title",
    descriptionKey: "features.media.description",
    href: "/midia-e-estetica",
    aiHint: "social media influencer"
  },
  {
    icon: <BarChart3 className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.data.title",
    descriptionKey: "features.data.description",
    href: "/dados-reais",
    aiHint: "scientific charts"
  },
  {
    icon: <BookOpenText className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.glossary.title",
    descriptionKey: "features.glossary.description",
    href: "/glossario",
    aiHint: "knowledge definitions"
  },
  {
    icon: <FileQuestion className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.myths.title",
    descriptionKey: "features.myths.description",
    href: "/mitos-e-verdades",
    aiHint: "question mark truth"
  },
  {
    icon: <GalleryVerticalEnd className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "features.history.title",
    descriptionKey: "features.history.description",
    href: "/corpo-historia-cultura",
    aiHint: "history art body"
  },
];

export default function HomePage() {
  const { t, language } = useLanguage(); // Added

  // Dynamically update page metadata based on language
  useEffect(() => {
    document.title = t('pageTitle');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('pageDescription'));
    }
    document.documentElement.lang = language;
  }, [t, language]);


  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-background dark:bg-card">
        <AnimatedScrollWrapper animation="translate-y-up">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            {t('hero.title')}
          </h1>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="fade-in" delay={0.2}>
          <Button asChild size="lg" className="mt-10 hover-scale-103">
            <Link href="/medicamentos">
              {t('hero.ctaButton')} <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </AnimatedScrollWrapper>
      </SectionContainer>

      <SectionContainer>
        <AnimatedScrollWrapper animation="translate-y-up">
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl mb-12">
            {t('sectionsTitle')}
          </h2>
        </AnimatedScrollWrapper>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featureConfigs.map((feature, index) => (
            <AnimatedScrollWrapper 
              key={feature.href} 
              animation="fade-in" 
              delay={0.1 * index} 
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 bg-card">
                <CardHeader className="items-center text-center md:items-start md:text-left">
                  {feature.icon}
                  <CardTitle className="text-xl">{t(feature.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center md:text-left">
                  <CardDescription>{t(feature.descriptionKey)}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full hover-scale-103">
                    <Link href={feature.href}>
                      {t('featureButton')} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
      </SectionContainer>
      
      <SectionContainer className="bg-background dark:bg-card">
         <AnimatedScrollWrapper animation="fade-in">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t('commitment.title')}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {t('commitment.text')}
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
