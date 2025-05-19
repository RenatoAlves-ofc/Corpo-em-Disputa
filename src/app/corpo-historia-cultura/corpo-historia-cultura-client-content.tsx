
"use client";

import Image from "next/image";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GalleryVerticalEnd, Landmark, Info, CalendarDays } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";

interface CulturalPoint {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  aiHint: string;
}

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
    imageSrc: `https://placehold.co/600x400.png`, 
    aiHint: point.aiHint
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
              <GalleryVerticalEnd className="w-7 h-7 mr-3 text-primary" /> {t('corpoHistoriaCulturaPage.pointSectionTitle')}
            </h2>
          </AnimatedScrollWrapper>
          <div className="relative pl-4 md:pl-6">
            {/* Vertical Timeline Line */}
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-1 bg-primary/30 rounded-full" aria-hidden="true"></div>

            {culturalPoints.map((point, index) => (
              <AnimatedScrollWrapper key={point.id} delay={index * 0.15} className="mb-10 md:mb-16">
                <div className="relative flex items-start">
                  {/* Dot on the timeline */}
                  <div className="absolute left-4 md:left-6 top-1 w-5 h-5 bg-background border-2 border-primary rounded-full -translate-x-[calc(50%-2px)] z-10 flex items-center justify-center">
                    <CalendarDays className="w-2 h-2 text-primary"/>
                  </div>
                  
                  {/* Content Card */}
                  <div className="ml-10 md:ml-14 w-full">
                    <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
                      <CardHeader>
                        <div className="relative w-full h-56 mb-4 rounded-md overflow-hidden bg-muted">
                          <Image
                            src={point.imageSrc}
                            alt={point.title}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={point.aiHint}
                          />
                        </div>
                        <CardTitle className="text-xl md:text-2xl flex items-center text-primary">
                            {/* <Landmark size={20} className="mr-2 text-primary shrink-0" /> */}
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
                </div>
              </AnimatedScrollWrapper>
            ))}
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
    
    

    