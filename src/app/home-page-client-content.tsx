
"use client";

import Image from "next/image";
import { ArrowRight, FlaskConical, MonitorSmartphone, BarChart3, BookOpenCheck, CheckCircle, FileText } from "lucide-react"; // Updated icons
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import React, { useEffect, useState } from "react";
import { DelayedLink } from "@/components/shared/delayed-link";
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from "@/lib/utils"; // Added import

interface FeatureConfig {
  icon: JSX.Element;
  titleKey: string;
  descriptionKey: string;
  href: string;
  aiHint: string;
  bgColorClass?: string; // For subtle background colors
}

// Updated featureConfigs based on the prompt's 4 main sections.
// Other pages like Glossário, Mitos e Verdades, História e Cultura are still navigable via MainNav.
const featureConfigs: FeatureConfig[] = [
  {
    icon: <FlaskConical className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.medications.title", // Re-using existing key, content will be updated in JSON
    descriptionKey: "homePage.features.medications.description", // Re-using existing key
    href: "/medicamentos",
    aiHint: "science lab experiment",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    icon: <MonitorSmartphone className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.media.title", // Re-using existing key
    descriptionKey: "homePage.features.media.description", // Re-using existing key
    href: "/midia-e-estetica",
    aiHint: "social media influence",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  {
    icon: <BarChart3 className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.data.title", // Re-using existing key
    descriptionKey: "homePage.features.data.description", // Re-using existing key
    href: "/dados-reais",
    aiHint: "data charts statistics",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    icon: <BookOpenCheck className="w-12 h-12 mb-4 text-primary" />, // Using BookOpenCheck for "Fontes e Referências"
    titleKey: "homePage.features.references.title", // New key needed
    descriptionKey: "homePage.features.references.description", // New key needed
    href: "/referencias",
    aiHint: "books library knowledge",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
];

export default function HomePageClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const [showTour, setShowTour] = useState(false);
  const [currentHighlightIndex, setCurrentHighlightIndex] = useState(0);

  const tourSections = React.useMemo(() => [
    { title: t('homePage.features.medications.title'), icon: <FlaskConical/>, description: t('homePage.features.medications.description')},
    { title: t('homePage.features.media.title'), icon: <MonitorSmartphone/>, description: t('homePage.features.media.description')},
    { title: t('homePage.features.data.title'), icon: <BarChart3/>, description: t('homePage.features.data.description')},
    { title: t('homePage.features.references.title'), icon: <BookOpenCheck/>, description: t('homePage.features.references.description')},
    { title: t('navigation.glossary'), icon: <FileText/>, description: t('glossarioPage.page.subtitle')},
    { title: t('navigation.mythsAndTruths'), icon: <CheckCircle/>, description: t('mitosVerdadesPage.page.subtitle')},
    // Add other main pages to the tour if desired
  ].map(feature => ({
    ...feature,
    // Ensure icon is cloned properly for tour styling
    icon: React.isValidElement(feature.icon) ? feature.icon : <FlaskConical/> 
  })), [t, language]);

  const handleStartTour = () => {
    setCurrentHighlightIndex(0);
    setShowTour(true);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showTour && currentHighlightIndex < tourSections.length) {
      timer = setTimeout(() => {
        setCurrentHighlightIndex(prevIndex => prevIndex + 1);
      }, 5000); 
    } else if (showTour && currentHighlightIndex >= tourSections.length) {
      timer = setTimeout(() => {
        setShowTour(false);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [showTour, currentHighlightIndex, tourSections.length]);

  if (showTour) {
    return (
      <div className="fixed inset-0 bg-background/90 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentHighlightIndex < tourSections.length && tourSections[currentHighlightIndex] && (
            <motion.div
              key={currentHighlightIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="text-center flex flex-col items-center max-w-2xl"
            >
              <div className="mb-6 text-primary">
                {React.cloneElement(tourSections[currentHighlightIndex].icon, { className: "w-16 h-16 sm:w-20 sm:h-20" })}
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                {tourSections[currentHighlightIndex].title}
              </h3>
               <p className="text-md sm:text-lg text-muted-foreground mt-4 leading-relaxed">
                {tourSections[currentHighlightIndex].description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {currentHighlightIndex >= tourSections.length && (
           <motion.div
            key="returning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="text-xl sm:text-2xl text-muted-foreground">{t('homePage.tour.returningToHome')}</p>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-card dark:bg-background">
        <AnimatedScrollWrapper animation="translate-y-up">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            {t('homePage.hero.title')}
          </h1>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            {t('homePage.hero.subtitle')}
          </p>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="fade-in" delay={0.2}>
          <Button size="lg" className="mt-10 hover-scale-103" onClick={handleStartTour}>
            {t('homePage.hero.ctaButton')} <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </AnimatedScrollWrapper>
      </SectionContainer>

      <SectionContainer>
        <AnimatedScrollWrapper animation="translate-y-up">
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl mb-16">
            {t('homePage.sectionsTitle')}
          </h2>
        </AnimatedScrollWrapper>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2"> {/* 2 columns on desktop */}
          {featureConfigs.map((feature, index) => (
            <AnimatedScrollWrapper
              key={feature.href}
              animation="fade-in"
              delay={0.1 * index}
            >
              <Card className={cn(
                "h-full flex flex-col hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md",
                feature.bgColorClass || 'bg-card' // Apply subtle background color
                )}>
                <CardHeader className="items-center text-center p-6">
                  {feature.icon}
                  <CardTitle className="text-2xl mt-2">{t(feature.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center p-6 pt-0">
                  {/* Example of textual highlights. These would come from JSON or be applied around t() calls */}
                  <CardDescription className="leading-relaxed text-base">
                    {feature.titleKey === "homePage.features.medications.title" ? (
                        <span dangerouslySetInnerHTML={{ __html: t('homePage.features.medications.description').replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
                    ) : feature.titleKey === "homePage.features.media.title" ? (
                        <span dangerouslySetInnerHTML={{ __html: t('homePage.features.media.description').replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
                    ) : feature.titleKey === "homePage.features.data.title" ? (
                         <span dangerouslySetInnerHTML={{ __html: t('homePage.features.data.description').replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
                    ): feature.titleKey === "homePage.features.references.title" ? (
                         <span dangerouslySetInnerHTML={{ __html: t('homePage.features.references.description').replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
                    ) : (
                      t(feature.descriptionKey)
                    )}
                  </CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full hover-scale-103 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <DelayedLink href={feature.href}>
                      {t('homePage.featureButton')} <ArrowRight className="ml-2 h-4 w-4" />
                    </DelayedLink>
                  </Button>
                </div>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="bg-card dark:bg-background">
         <AnimatedScrollWrapper animation="fade-in">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t('homePage.commitment.title')}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t('homePage.commitment.text')}
          </p>
           <Image
            src="https://i.ibb.co/1f6Zn4By/corpo-em-disputa.png"
            alt={t('homePage.commitment.imageAlt')}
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
