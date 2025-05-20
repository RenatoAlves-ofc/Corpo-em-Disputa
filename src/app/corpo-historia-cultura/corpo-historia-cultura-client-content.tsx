
"use client";

import React, { useEffect, useMemo } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";
import {
  Scale,
  Shield,
  Scroll,
  Palette,
  Gem,
  Film,
  Flower2,
  Dumbbell,
  Smartphone,
  Brain,
  Landmark,
  Info,
  Hourglass,
  Castle,
  Paintbrush,
  Factory,
  Tv,
  Users,
  Bot,
  BookOpen
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CulturalPoint {
  id: string;
  titleKey: string; 
  descriptionKey: string; 
  lucideIconName: string;
}

const iconMap: { [key: string]: LucideIcon } = {
  Scale, Shield, Scroll, Palette, Gem, Film, Flower2, Dumbbell, Smartphone, Brain, Landmark,
  Hourglass, Castle, Paintbrush, Factory, Tv, Users, Bot, BookOpen
};

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  if (typeof textKey !== 'string' || !textKey) { 
    // console.warn(`[CorpoHistoriaCulturaClientContent] getFormattedHtml called with invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  // console.warn(`[CorpoHistoriaCulturaClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText, ". Falling back to the key itself.");
  return textKey; // Fallback to the original key if rawText is not a string
};


export default function CorpoHistoriaCulturaClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const culturalPoints: CulturalPoint[] = useMemo(() => {
    const pointsMetadataFromT: any[] = Array.isArray(t('corpoHistoriaCulturaPage.points')) 
      ? t('corpoHistoriaCulturaPage.points') 
      : [];
    
    return pointsMetadataFromT.map((pointMeta: any) => ({
      id: pointMeta.id, // e.g. "greciaAntiga"
      // Construct the full key path to the title and description strings within "pointsData"
      titleKey: `corpoHistoriaCulturaPage.pointsData.${pointMeta.id}.title`, 
      descriptionKey: `corpoHistoriaCulturaPage.pointsData.${pointMeta.id}.description`,
      lucideIconName: pointMeta.lucideIconName || "Landmark",
    }));
  }, [t]); // Depend on `t` function, which changes when translations load


  const pageAlertTitleKey = 'corpoHistoriaCulturaPage.alert.title';
  const pageAlertDescriptionKey = 'corpoHistoriaCulturaPage.alert.description';
  const itemDisclaimerKey = 'corpoHistoriaCulturaPage.itemDisclaimer';


  return (
    <SectionContainer>
      <PageHeader
        title={<><BookOpen className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('corpoHistoriaCulturaPage.page.title', t) }} /> ✨</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('corpoHistoriaCulturaPage.page.subtitle', t) }} />}
      />
      {getFormattedHtml(pageAlertTitleKey, t) && (
         <AnimatedScrollWrapper>
            <Alert className="mb-10 bg-secondary dark:bg-card border-primary/30 shadow-md">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="text-primary font-semibold">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(pageAlertTitleKey, t) }} />
            </AlertTitle>
            <AlertDescription className="text-foreground/80">
                 <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(pageAlertDescriptionKey, t) }} />
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {culturalPoints && culturalPoints.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-bold mb-12 text-foreground flex items-center justify-center">
              {React.createElement(iconMap.Landmark || BookOpen, { className: "w-8 h-8 mr-3 text-primary" })}
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('corpoHistoriaCulturaPage.pointSectionTitle', t) }} />
            </h2>
          </AnimatedScrollWrapper>

          <div className="relative py-8">
            <div
              className="absolute top-0 bottom-0 left-1/2 w-1 bg-primary/30 rounded-full -translate-x-1/2"
              aria-hidden="true"
            ></div>

            {culturalPoints.map((point, index) => {
              const IconComponent = iconMap[point.lucideIconName] || iconMap.Landmark || BookOpen;
              const isContentOnTheLeft = index % 2 === 0; 

              return (
                <AnimatedScrollWrapper key={point.id} delay={index * 0.15} className="mb-10 md:mb-12">
                  <div className={cn(
                    "relative flex items-start group",
                    isContentOnTheLeft ? "flex-row-reverse" : "flex-row" 
                  )}>
                    <div className={cn(
                      "w-[calc(50%-2.5rem)] sm:w-[calc(50%-3rem)] md:w-[calc(50%-4rem)]",
                      isContentOnTheLeft ? "mr-auto pr-4 sm:pr-6 md:pr-8" : "ml-auto pl-4 sm:pl-6 md:pl-8" 
                    )}>
                      <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group-hover:scale-102 bg-card p-1">
                        <CardHeader className="p-4 md:p-5">
                          <CardTitle className="text-xl md:text-2xl text-primary font-bold">
                              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(point.titleKey, t) }} />
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow p-4 md:p-5 pt-0">
                          <CardDescription className="leading-relaxed text-base">
                            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(point.descriptionKey, t) }} />
                          </CardDescription>
                           <p className="mt-4 text-xs italic text-muted-foreground/80">
                              <Info size={14} className="inline-block mr-1" />
                              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(itemDisclaimerKey, t) }} />
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className={cn(
                        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10",
                        "flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-background rounded-full border-2 border-primary shadow-md"
                      )}>
                       <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                  </div>
                </AnimatedScrollWrapper>
              );
            })}
          </div>
        </>
      ) : (
        !getFormattedHtml(pageAlertTitleKey, t) && ( 
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('corpoHistoriaCulturaPage.noItems', t) }} />
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}

