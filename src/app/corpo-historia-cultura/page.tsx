
"use client";

import Image from "next/image";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GalleryVerticalEnd, Landmark, Info } from "lucide-react";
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

export default function CorpoHistoriaCulturaPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('corpoHistoriaCulturaPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('corpoHistoriaCulturaPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  const culturalPoints: CulturalPoint[] = (t('corpoHistoriaCulturaPage.points') || []).map((point: any) => ({
    id: point.id,
    title: point.title,
    description: point.description,
    imageSrc: `https://placehold.co/600x400.png`, // Default placeholder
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
            <Alert className="mb-10 bg-secondary dark:bg-card">
            <Info className="h-5 w-5" />
            <AlertTitle>{pageAlert.title}</AlertTitle>
            <AlertDescription>
                {pageAlert.description}
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {culturalPoints && culturalPoints.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-semibold mb-8 text-foreground flex items-center">
              <GalleryVerticalEnd className="w-7 h-7 mr-3 text-primary" /> {t('corpoHistoriaCulturaPage.pointSectionTitle')}
            </h2>
          </AnimatedScrollWrapper>
          <div className="grid md:grid-cols-2 gap-8">
            {culturalPoints.map((point, index) => (
              <AnimatedScrollWrapper key={point.id} delay={index * 0.1}>
                <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
                  <CardHeader>
                    <div className="relative w-full h-56 mb-4 rounded-md overflow-hidden">
                      <Image
                        src={point.imageSrc}
                        alt={point.title}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={point.aiHint}
                      />
                    </div>
                    <CardTitle className="text-xl flex items-center">
                        <Landmark size={20} className="mr-2 text-primary shrink-0" />
                        {point.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription className="leading-relaxed">
                        {point.description}
                    </CardDescription>
                     <p className="mt-4 text-xs italic text-muted-foreground/80">
                        [Esta é uma descrição inicial. Análises aprofundadas e referências serão adicionadas.]
                    </p>
                  </CardContent>
                </Card>
              </AnimatedScrollWrapper>
            ))}
          </div>
        </>
      ) : (
        !pageAlert?.title && (
          <p className="text-muted-foreground text-center py-10">
            Nenhum ponto histórico ou cultural listado no momento.
          </p>
        )
      )}
    </SectionContainer>
  );
}

    