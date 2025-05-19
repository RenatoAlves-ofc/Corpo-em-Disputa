
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { FileQuestion } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import type { Metadata } from "next";

export default function MitosVerdadesPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('mitosVerdadesPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('mitosVerdadesPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  return (
    <SectionContainer>
      <PageHeader
        title={t('mitosVerdadesPage.page.title')}
        subtitle={t('mitosVerdadesPage.page.subtitle')}
      />
      <AnimatedScrollWrapper>
        <Alert className="bg-secondary dark:bg-card">
          <FileQuestion className="h-5 w-5" />
          <AlertTitle>{t('mitosVerdadesPage.alert.title')}</AlertTitle>
          <AlertDescription>
            {t('mitosVerdadesPage.alert.description')}
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>
      {/* Futuramente, aqui podem ser listados os mitos e verdades */}
    </SectionContainer>
  );
}

    