
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileQuestion, CheckCircle, XCircle, Info, HelpCircle } from "lucide-react"; // Changed icon
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import { cn } from "@/lib/utils"; // Added import

interface MythTruthItem {
  id: string;
  myth: string;
  truth: string;
  explanation: string;
}

export default function MitosVerdadesClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const itemsFromT = t('mitosVerdadesPage.items');
  const mythTruthItems: MythTruthItem[] = (Array.isArray(itemsFromT) ? itemsFromT : []).map((item: any) => ({
    id: item.id,
    myth: item.myth,
    truth: item.truth,
    explanation: item.explanation
  }));

  const pageAlert = t('mitosVerdadesPage.alert');

  return (
    <SectionContainer>
      <PageHeader
        title={<><HelpCircle className="inline-block h-10 w-10 mr-3 text-primary" />{t('mitosVerdadesPage.page.title')} 🎯</>}
        subtitle={t('mitosVerdadesPage.page.subtitle')}
      />
      {pageAlert && pageAlert.title && (
         <AnimatedScrollWrapper>
            <Alert className="mb-8 bg-secondary dark:bg-card shadow-md">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="font-semibold text-primary">{pageAlert.title}</AlertTitle>
            <AlertDescription className="text-foreground/80">
                <span dangerouslySetInnerHTML={{ __html: pageAlert.description.replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {mythTruthItems && mythTruthItems.length > 0 ? (
        <AnimatedScrollWrapper>
           <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
             {t('mitosVerdadesPage.itemSectionTitle')}
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {mythTruthItems.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <AccordionItem value={item.id} className="border rounded-lg shadow-md bg-card hover:shadow-lg transition-shadow overflow-hidden">
                  <AccordionTrigger className="text-lg hover:text-primary transition-colors text-left px-6 py-4 font-semibold">
                    <XCircle className="w-6 h-6 mr-3 text-destructive inline-block shrink-0" /> {item.myth}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground p-6 bg-background border-t space-y-3">
                    <p className="font-semibold text-foreground flex items-start text-lg">
                        <CheckCircle className="w-6 h-6 mr-3 text-green-600 dark:text-green-500 shrink-0 mt-0.5" /> {item.truth}
                    </p>
                    <p className="leading-relaxed text-base">
                        <span dangerouslySetInnerHTML={{ __html: item.explanation.replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
                    </p>
                    <p className="text-xs italic text-muted-foreground/80 pt-2 border-t border-dashed mt-3">
                        <Info size={14} className="inline-block mr-1" />{t('mitosVerdadesPage.itemDisclaimer')}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </AnimatedScrollWrapper>
            ))}
          </Accordion>
        </AnimatedScrollWrapper>
      ) : (
         !pageAlert?.title && (
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              {t('mitosVerdadesPage.noItems')}
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
