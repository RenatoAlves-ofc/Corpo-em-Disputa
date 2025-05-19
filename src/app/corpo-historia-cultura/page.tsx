
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { GalleryVerticalEnd } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import type { Metadata } from "next";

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

  return (
    <SectionContainer>
      <PageHeader
        title={t('corpoHistoriaCulturaPage.page.title')}
        subtitle={t('corpoHistoriaCulturaPage.page.subtitle')}
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <GalleryVerticalEnd className="h-5 w-5" />
          <AlertTitle>{t('corpoHistoriaCulturaPage.alert.title')}</AlertTitle>
          <AlertDescription>
            {t('corpoHistoriaCulturaPage.alert.description')}
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser apresentados os conteúdos sobre história e cultura */}
    </SectionContainer>
  );
}

    