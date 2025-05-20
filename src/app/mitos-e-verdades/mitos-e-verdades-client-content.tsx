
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

interface MythTruthDefinition {
  id: string;
  myth: string; 
  truth: string; 
  explanation: string; 
}

// Helper function to apply markup to an already translated string
const applyMarkup = (rawText: string | undefined): string => {
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  // console.warn(`[MitosVerdadesClientContent - applyMarkup] Input was not a string. Received:`, rawText);
  return ''; 
};

// Helper function to get a translated string by key and then apply markup
const getFormattedHtmlByKey = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[MitosVerdadesClientContent - getFormattedHtmlByKey] Invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey);
  return applyMarkup(rawText);
};

export default function MitosVerdadesClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const itemsFromT: any[] = Array.isArray(t('mitosVerdadesPage.items')) ? t('mitosVerdadesPage.items') : [];
  
  const mythTruthItems: MythTruthDefinition[] = itemsFromT.map((item: any) => ({
    id: item.id,
    myth: item.myth, 
    truth: item.truth, 
    explanation: item.explanation 
  }));

  const pageAlertTitleKey = 'mitosVerdadesPage.alert.title';
  const pageAlertDescriptionKey = 'mitosVerdadesPage.alert.description';
  const itemDisclaimerKey = 'mitosVerdadesPage.itemDisclaimer';


  return (
    <SectionContainer>
      <PageHeader
        title={<><HelpCircle className="inline-block h-10 w-10 mr-3 text-primary" /><span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('mitosVerdadesPage.page.title', t) }} /> 🎯</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('mitosVerdadesPage.page.subtitle', t) }} />}
      />
      {getFormattedHtmlByKey(pageAlertTitleKey, t) && (
         <AnimatedScrollWrapper>
            <Alert className="mb-8 bg-secondary dark:bg-card shadow-md">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="font-semibold text-primary">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey(pageAlertTitleKey, t) }} />
            </AlertTitle>
            <AlertDescription className="text-foreground/80">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey(pageAlertDescriptionKey, t) }} />
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {mythTruthItems && mythTruthItems.length > 0 ? (
        <AnimatedScrollWrapper>
           <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
             <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('mitosVerdadesPage.itemSectionTitle', t) }} />
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {mythTruthItems.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <AccordionItem value={item.id} className="border rounded-lg shadow-md bg-card hover:shadow-lg transition-shadow overflow-hidden">
                  <AccordionTrigger className="text-lg hover:text-primary transition-colors text-left px-6 py-4 font-semibold">
                    <XCircle className="w-6 h-6 mr-3 text-destructive inline-block shrink-0" />
                     <span dangerouslySetInnerHTML={{ __html: applyMarkup(item.myth) }} />
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground p-6 bg-background border-t space-y-3">
                    <div className="font-semibold text-foreground flex items-start text-lg mb-3"> 
                        <CheckCircle className="w-6 h-6 mr-3 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
                        <span dangerouslySetInnerHTML={{ __html: applyMarkup(item.truth) }} />
                    </div>
                    <div className="leading-relaxed text-base space-y-2"> 
                        <span dangerouslySetInnerHTML={{ __html: applyMarkup(item.explanation) }} />
                    </div>
                    <p className="text-xs italic text-muted-foreground/80 pt-3 border-t border-dashed mt-4"> 
                        <Info size={14} className="inline-block mr-1" />
                        <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey(itemDisclaimerKey, t) }} />
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </AnimatedScrollWrapper>
            ))}
          </Accordion>
        </AnimatedScrollWrapper>
      ) : (
         !getFormattedHtmlByKey(pageAlertTitleKey, t) && ( 
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('mitosVerdadesPage.noItems', t) }} />
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
