
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileQuestion, CheckCircle, XCircle, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";

interface MythTruthItem {
  id: string;
  myth: string;
  truth: string;
  explanation: string;
}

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

  const mythTruthItems: MythTruthItem[] = (t('mitosVerdadesPage.items') || []).map((item: any) => ({
    id: item.id,
    myth: item.myth,
    truth: item.truth,
    explanation: item.explanation
  }));

  const pageAlert = t('mitosVerdadesPage.alert');

  return (
    <SectionContainer>
      <PageHeader
        title={t('mitosVerdadesPage.page.title')}
        subtitle={t('mitosVerdadesPage.page.subtitle')}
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

      {mythTruthItems && mythTruthItems.length > 0 ? (
        <AnimatedScrollWrapper>
           <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
            <FileQuestion className="w-7 h-7 mr-3 text-primary" /> {t('mitosVerdadesPage.itemSectionTitle')}
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {mythTruthItems.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <AccordionItem value={item.id}>
                  <AccordionTrigger className="text-lg hover:text-primary transition-colors text-left">
                    <XCircle className="w-5 h-5 mr-2 text-destructive inline-block shrink-0" /> {item.myth}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground p-4 bg-card rounded-b-md space-y-3">
                    <p className="font-semibold text-foreground flex items-start">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-600 dark:text-green-500 shrink-0 mt-0.5" /> {item.truth}
                    </p>
                    <p className="leading-relaxed">{item.explanation}</p>
                    <p className="mt-3 text-xs italic text-muted-foreground/80">
                        [Esta é uma explicação inicial. Referências científicas detalhadas serão adicionadas.]
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </AnimatedScrollWrapper>
            ))}
          </Accordion>
        </AnimatedScrollWrapper>
      ) : (
         !pageAlert?.title && (
          <p className="text-muted-foreground text-center py-10">
            Nenhum mito ou verdade listado no momento.
          </p>
        )
      )}
    </SectionContainer>
  );
}

    