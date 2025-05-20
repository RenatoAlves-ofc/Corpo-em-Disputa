
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, XCircle, Info, HelpCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface MythTruthItem {
  id: string;
  mythKey: string;
  truthKey: string;
  explanationKey: string;
}

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  console.warn(`[MitosVerdadesClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};

export default function MitosVerdadesClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const itemsFromT = Array.isArray(t('mitosVerdadesPage.items')) ? t('mitosVerdadesPage.items') : [];
  const mythTruthItems: MythTruthItem[] = itemsFromT.map((item: any) => ({
    id: item.id,
    mythKey: item.mythKey,
    truthKey: item.truthKey,
    explanationKey: item.explanationKey
  }));

  const pageAlertTitleKey = 'mitosVerdadesPage.alert.title';
  const pageAlertDescriptionKey = 'mitosVerdadesPage.alert.description';

  return (
    <SectionContainer>
      <PageHeader
        title={<><HelpCircle className="inline-block h-10 w-10 mr-3 text-primary" /><span dangerouslySetInnerHTML={{ __html: getFormattedHtml('mitosVerdadesPage.page.title', t) }} /> 🎯</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('mitosVerdadesPage.page.subtitle', t) }} />}
      />
      {t(pageAlertTitleKey) && (
         <AnimatedScrollWrapper>
            <Alert className="mb-8 bg-secondary dark:bg-card shadow-md">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="font-semibold text-primary">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(pageAlertTitleKey, t) }} />
            </AlertTitle>
            <AlertDescription className="text-foreground/80">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(pageAlertDescriptionKey, t) }} />
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {mythTruthItems && mythTruthItems.length > 0 ? (
        <AnimatedScrollWrapper>
           <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
             <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('mitosVerdadesPage.itemSectionTitle', t) }} />
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {mythTruthItems.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <AccordionItem value={item.id} className="border rounded-lg shadow-md bg-card hover:shadow-lg transition-shadow overflow-hidden">
                  <AccordionTrigger className="text-lg hover:text-primary transition-colors text-left px-6 py-4 font-semibold">
                    <XCircle className="w-6 h-6 mr-3 text-destructive inline-block shrink-0" />
                     <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.mythKey, t) }} />
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground p-6 bg-background border-t space-y-3">
                    <p className="font-semibold text-foreground flex items-start text-lg">
                        <CheckCircle className="w-6 h-6 mr-3 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
                        <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.truthKey, t) }} />
                    </p>
                    <p className="leading-relaxed text-base">
                        <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.explanationKey, t) }} />
                    </p>
                    <p className="text-xs italic text-muted-foreground/80 pt-2 border-t border-dashed mt-3">
                        <Info size={14} className="inline-block mr-1" />
                        <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('mitosVerdadesPage.itemDisclaimer', t) }} />
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </AnimatedScrollWrapper>
            ))}
          </Accordion>
        </AnimatedScrollWrapper>
      ) : (
         !t(pageAlertTitleKey) && (
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('mitosVerdadesPage.noItems', t) }} />
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
