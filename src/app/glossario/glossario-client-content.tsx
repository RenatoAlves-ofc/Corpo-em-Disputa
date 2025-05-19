
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpenText, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";

interface GlossaryTerm {
  id: string;
  name: string;
  definition: string;
}

export default function GlossarioClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const termsFromT = t('glossarioPage.terms');
  const glossaryTerms: GlossaryTerm[] = (Array.isArray(termsFromT) ? termsFromT : []).map((term: any) => ({
    id: term.id,
    name: term.name, 
    definition: term.definition 
  }));

  const pageAlert = t('glossarioPage.alert');

  return (
    <SectionContainer>
      <PageHeader
        title={t('glossarioPage.page.title')}
        subtitle={t('glossarioPage.page.subtitle')}
      />
      {pageAlert && pageAlert.title && (
         <AnimatedScrollWrapper>
            <Alert className="mb-8 bg-secondary dark:bg-card">
            <Info className="h-5 w-5" />
            <AlertTitle>{pageAlert.title}</AlertTitle>
            <AlertDescription>
                {pageAlert.description}
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {glossaryTerms && glossaryTerms.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
              <BookOpenText className="w-7 h-7 mr-3 text-primary" /> {t('glossarioPage.termSectionTitle')}
            </h2>
          </AnimatedScrollWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {glossaryTerms.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground leading-relaxed">
                      {item.definition}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedScrollWrapper>
            ))}
          </div>
        </>
      ) : (
        !pageAlert?.title && ( 
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              {t('glossarioPage.noTerms')}
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}

    