
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { BookOpenText } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import type { Metadata } from "next";

export default function GlossarioPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('glossarioPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('glossarioPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  return (
    <SectionContainer>
      <PageHeader
        title={t('glossarioPage.page.title')}
        subtitle={t('glossarioPage.page.subtitle')}
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <BookOpenText className="h-5 w-5" />
          <AlertTitle>{t('glossarioPage.alert.title')}</AlertTitle>
          <AlertDescription>
            {t('glossarioPage.alert.description')}
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser listados os termos do glossário */}
    </SectionContainer>
  );
}

    