
"use client";

import Image from "next/image";
import { ArrowRight, FlaskConical, MonitorSmartphone, BarChart3, BookOpenText, FileQuestion, GalleryVerticalEnd } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import React, { useEffect, useState } from "react";
import { DelayedLink } from "@/components/shared/delayed-link";
import { AnimatePresence, motion } from 'framer-motion';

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
    titleKey: "homePage.features.medications.title",
    descriptionKey: "homePage.features.medications.description",
    href: "/medicamentos",
    aiHint: "science lab"
  },
  {
    icon: <MonitorSmartphone className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "homePage.features.media.title",
    descriptionKey: "homePage.features.media.description",
    href: "/midia-e-estetica",
    aiHint: "social media influencer"
  },
  {
    icon: <BarChart3 className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "homePage.features.data.title",
    descriptionKey: "homePage.features.data.description",
    href: "/dados-reais",
    aiHint: "scientific charts"
  },
  {
    icon: <BookOpenText className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "homePage.features.glossary.title",
    descriptionKey: "homePage.features.glossary.description",
    href: "/glossario",
    aiHint: "knowledge definitions"
  },
  {
    icon: <FileQuestion className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "homePage.features.myths.title",
    descriptionKey: "homePage.features.myths.description",
    href: "/mitos-e-verdades",
    aiHint: "question mark truth"
  },
  {
    icon: <GalleryVerticalEnd className="w-10 h-10 mb-4 text-primary" />,
    titleKey: "homePage.features.history.title",
    descriptionKey: "homePage.features.history.description",
    href: "/corpo-historia-cultura",
    aiHint: "history art body"
  },
];

export default function HomePageClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const [showTour, setShowTour] = useState(false);
  const [currentHighlightIndex, setCurrentHighlightIndex] = useState(0);

  const tourSections = React.useMemo(() => featureConfigs.map(feature => ({
    title: t(feature.titleKey),
    icon: feature.icon,
    description: t(feature.descriptionKey)
  })), [t, language]); // Add language to dependencies to re-translate titles if language changes during tour (unlikely but good practice)

  const handleStartTour = () => {
    setCurrentHighlightIndex(0);
    setShowTour(true);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showTour && currentHighlightIndex < tourSections.length) {
      timer = setTimeout(() => {
        setCurrentHighlightIndex(prevIndex => prevIndex + 1);
      }, 2500); // Display each title for 2.5 seconds
    } else if (showTour && currentHighlightIndex >= tourSections.length) {
      // Tour finished, wait a bit then hide tour
      timer = setTimeout(() => {
        setShowTour(false);
      }, 1500); // Wait 1.5s after last item before returning to hero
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
              className="text-center flex flex-col items-center"
            >
              <div className="mb-6 text-primary">
                {/* Clone icon to apply different size for tour */}
                {React.cloneElement(tourSections[currentHighlightIndex].icon, { className: "w-16 h-16 sm:w-20 sm:h-20" })}
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground max-w-xl">
                {tourSections[currentHighlightIndex].title}
              </h3>
               <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-md">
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
            <p className="text-lg sm:text-xl text-muted-foreground">{t('homePage.tour.returningToHome')}</p>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-background dark:bg-card">
        <AnimatedScrollWrapper animation="translate-y-up">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            {t('homePage.hero.title')}
          </h1>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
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
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl mb-12">
            {t('homePage.sectionsTitle')}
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

      <SectionContainer className="bg-background dark:bg-card">
         <AnimatedScrollWrapper animation="fade-in">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t('homePage.commitment.title')}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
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
