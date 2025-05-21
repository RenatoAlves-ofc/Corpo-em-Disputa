
"use client";

import Image from "next/image";
import { ArrowRight, FlaskConical, MonitorSmartphone, BarChart3, BookOpenCheck, CheckCircle, FileText, HandHeart, Users, MessageCircleQuestion, Scale, Library, BookOpenText, HelpCircle, GalleryVerticalEnd } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/section-container";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import React, { useEffect, useState } from "react";
import { DelayedLink } from "@/components/shared/delayed-link";
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from "@/lib/utils";

interface FeatureConfig {
  icon: JSX.Element;
  titleKey: string;
  descriptionKey: string;
  href: string;
  aiHint: string;
  bgColorClass?: string;
}

const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any, replacementsArg?: Record<string, string>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[HomePageClientContent] getFormattedHtml called with invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey, replacementsArg);

  if (typeof rawText === 'string') {
     // Only apply markdown if a translation was found and it's not a fallback key itself
     if (rawText !== textKey || !textKey.startsWith('navigation.') && !textKey.startsWith('footer.') && !textKey.startsWith('toast.')) {
      return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    return rawText; // Return rawText (which is the key) if no translation found for this specific namespace
  }
  // console.warn(`[HomePageClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText, `Type: ${typeof rawText}. Falling back to key itself.`);
  return String(textKey); // Fallback to the original key if rawText is not a string
};


const featureConfigs: FeatureConfig[] = [
  {
    icon: <FlaskConical className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.medications.title",
    descriptionKey: "homePage.features.medications.description",
    href: "/medicamentos",
    aiHint: "science lab experiment",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    icon: <MonitorSmartphone className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.media.title",
    descriptionKey: "homePage.features.media.description",
    href: "/midia-e-estetica",
    aiHint: "social media influence",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  {
    icon: <BarChart3 className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.data.title",
    descriptionKey: "homePage.features.data.description",
    href: "/dados-reais",
    aiHint: "data charts statistics",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    icon: <BookOpenText className="w-12 h-12 mb-4 text-primary" />,
    titleKey: "homePage.features.glossary.title",
    descriptionKey: "homePage.features.glossary.description",
    href: "/glossario",
    aiHint: "dictionary definition",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  {
    icon: <HelpCircle className="w-12 h-12 mb-4 text-primary" />, 
    titleKey: "homePage.features.myths.title",
    descriptionKey: "homePage.features.myths.description",
    href: "/mitos-e-verdades",
    aiHint: "truth versus myth",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    icon: <GalleryVerticalEnd className="w-12 h-12 mb-4 text-primary" />, 
    titleKey: "homePage.features.historyCulture.title",
    descriptionKey: "homePage.features.historyCulture.description",
    href: "/corpo-historia-cultura",
    aiHint: "historical artifacts",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  }
];


export default function HomePageClientContent() {
  const { t, language, isLoadingTranslations } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const [showTour, setShowTour] = useState(false);
  const [currentHighlightIndex, setCurrentHighlightIndex] = useState(0);

  const tourSections = React.useMemo(() => {
    return featureConfigs.map(feature => ({ // Tour all main features
      titleKey: feature.titleKey,
      icon: feature.icon,
      descriptionKey: feature.descriptionKey
    })).map(feature => ({
      ...feature,
      icon: React.isValidElement(feature.icon) ? feature.icon : <FlaskConical/>
    }));
  }, []); // Removed t and language dependency as keys are static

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
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(tourSections[currentHighlightIndex].titleKey, t) }} />
              </h3>
               <p className="text-md sm:text-lg text-muted-foreground mt-4 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: getFormattedHtml(tourSections[currentHighlightIndex].descriptionKey, t) }}
               />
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
            <p className="text-xl sm:text-2xl text-muted-foreground">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('homePage.tour.returningToHome', t) }} />
            </p>
          </motion.div>
        )}
      </div>
    );
  }
  
  const heroTitle = getFormattedHtml('homePage.hero.title', t);
  const heroSubtitle = getFormattedHtml('homePage.hero.subtitle', t);
  const heroCtaButton = getFormattedHtml('homePage.hero.ctaButton', t);
  const sectionsTitle = getFormattedHtml('homePage.sectionsTitle', t);
  const featureButtonText = getFormattedHtml('homePage.featureButton', t);
  const commitmentTitle = getFormattedHtml('homePage.commitment.title', t);
  const commitmentText = getFormattedHtml('homePage.commitment.text', t);
  const commitmentImageAlt = getFormattedHtml('homePage.commitment.imageAlt', t);


  return (
    <>
      <SectionContainer className="pt-16 pb-10 md:pt-24 md:pb-16 text-center bg-card dark:bg-background">
        <AnimatedScrollWrapper animation="translate-y-up">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            <span dangerouslySetInnerHTML={{ __html: heroTitle }} />
          </h1>
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto"
             dangerouslySetInnerHTML={{ __html: heroSubtitle }}
           />
        </AnimatedScrollWrapper>
        <AnimatedScrollWrapper animation="fade-in" delay={0.2}>
          <Button size="lg" className="mt-10 hover-scale-103" onClick={handleStartTour}>
            <span dangerouslySetInnerHTML={{ __html: heroCtaButton }} /> <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </AnimatedScrollWrapper>
      </SectionContainer>

      <SectionContainer>
        <AnimatedScrollWrapper animation="translate-y-up">
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl mb-16">
            <span dangerouslySetInnerHTML={{ __html: sectionsTitle }} />
          </h2>
        </AnimatedScrollWrapper>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featureConfigs.map((feature, index) => (
            <AnimatedScrollWrapper
              key={feature.href}
              animation="fade-in"
              delay={0.1 * index}
            >
              <Card className={cn(
                "h-full flex flex-col hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md rounded-2xl", 
                feature.bgColorClass || 'bg-card'
                )}>
                <CardHeader className="items-center text-center p-6">
                  {React.cloneElement(feature.icon, { className: "w-12 h-12 mb-4 text-primary group-hover:scale-105 transition-transform"})}
                  <CardTitle className="text-2xl mt-2 group-hover:text-primary transition-colors">
                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(feature.titleKey, t) }} />
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center p-6 pt-0">
                  <CardDescription className="leading-relaxed text-base">
                     <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(feature.descriptionKey, t) }} />
                  </CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full hover-scale-103 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <DelayedLink href={feature.href}>
                      <span dangerouslySetInnerHTML={{ __html: featureButtonText }} /> <ArrowRight className="ml-2 h-4 w-4" />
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
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl flex items-center justify-center">
             <HandHeart className="w-10 h-10 mr-3 text-primary"/> <span dangerouslySetInnerHTML={{ __html: commitmentTitle }} />
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground"
             dangerouslySetInnerHTML={{ __html: commitmentText }}
          />
           <Image
            src="https://i.ibb.co/1f6Zn4By/corpo-em-disputa.png"
            alt={commitmentImageAlt}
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
