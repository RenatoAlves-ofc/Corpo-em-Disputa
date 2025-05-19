
"use client";

import React, { useEffect } from "react";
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
  Info
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CulturalPoint {
  id: string;
  title: string;
  description: string;
  lucideIconName: string;
}

const iconMap: { [key: string]: LucideIcon } = {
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
  Landmark, // Fallback icon
};

export default function CorpoHistoriaCulturaClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const pointsFromT = t('corpoHistoriaCulturaPage.points');
  const culturalPoints: CulturalPoint[] = (Array.isArray(pointsFromT) ? pointsFromT : []).map((point: any) => ({
    id: point.id,
    title: point.title,
    description: point.description,
    lucideIconName: point.lucideIconName || "Landmark", // Fallback icon name
  }));
  
  const pageAlert = t('corpoHistoriaCulturaPage.alert');

  return (
    <SectionContainer>
      <PageHeader
        title={t('corpoHistoriaCulturaPage.page.title')}
        subtitle={t('corpoHistoriaCulturaPage.page.subtitle')}
      />
      {pageAlert && pageAlert.title && (
         <AnimatedScrollWrapper>
            <Alert className="mb-10 bg-secondary dark:bg-card border-primary/30">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="text-primary">{pageAlert.title}</AlertTitle>
            <AlertDescription>
                {pageAlert.description}
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {culturalPoints && culturalPoints.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-semibold mb-12 text-foreground flex items-center justify-center">
              {React.createElement(iconMap.Landmark, { className: "w-7 h-7 mr-3 text-primary" })} 
              {t('corpoHistoriaCulturaPage.pointSectionTitle')}
            </h2>
          </AnimatedScrollWrapper>
          
          <div className="relative py-8">
            {/* Central Vertical Timeline Line */}
            <div 
              className="absolute top-0 bottom-0 left-1/2 w-1 bg-primary/30 rounded-full -translate-x-1/2" 
              aria-hidden="true"
            ></div>

            {culturalPoints.map((point, index) => {
              const IconComponent = iconMap[point.lucideIconName] || iconMap.Landmark;
              const isLeftAligned = index % 2 !== 0; // Content on the left for odd indices

              return (
                <AnimatedScrollWrapper key={point.id} delay={index * 0.15} className="mb-10 md:mb-12">
                  <div className={cn(
                    "relative flex items-start group",
                    isLeftAligned ? "flex-row-reverse" : "flex-row"
                  )}>
                    {/* Content Card Container (takes up roughly half width, accounting for spacing) */}
                    <div className={cn(
                      "w-[calc(50%-2.5rem)] sm:w-[calc(50%-3rem)] md:w-[calc(50%-4rem)]",
                      isLeftAligned ? "mr-auto pr-4 sm:pr-6 md:pr-8" : "ml-auto pl-4 sm:pl-6 md:pl-8"
                    )}>
                      <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group-hover:scale-102">
                        <CardHeader>
                          <CardTitle className="text-xl md:text-2xl text-primary">
                              {point.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <CardDescription className="leading-relaxed text-base">
                              {point.description}
                          </CardDescription>
                           <p className="mt-4 text-xs italic text-muted-foreground/80">
                              {t('corpoHistoriaCulturaPage.itemDisclaimer')}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Icon on the central line */}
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
        !pageAlert?.title && (
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              {t('corpoHistoriaCulturaPage.noItems')}
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
    

    