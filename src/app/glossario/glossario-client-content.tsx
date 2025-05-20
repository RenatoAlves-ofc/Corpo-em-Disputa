
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpenText, Info, CheckCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface GlossaryTermDefinition {
  id: string;
  name: string; // Direct string from JSON, contains markdown
  definition: string; // Direct string from JSON, contains markdown
  bgColorClass?: string;
}

// Helper function to apply markup to an already translated string
const applyMarkup = (rawText: string | undefined): string => {
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  // console.warn(`[GlossarioClientContent - applyMarkup] Input was not a string. Received:`, rawText);
  return ''; // Fallback for non-string or undefined
};

// Helper function to get a translated string by key and then apply markup (for page titles, alerts, etc.)
const getFormattedHtmlByKey = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[GlossarioClientContent - getFormattedHtmlByKey] Invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey);
  return applyMarkup(rawText); 
};


export default function GlossarioClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const termsFromT: any[] = Array.isArray(t('glossarioPage.terms')) ? t('glossarioPage.terms') : [];
  
  const glossaryTerms: GlossaryTermDefinition[] = termsFromT.map((term: any, index: number) => ({
    id: term.id,
    name: term.name, 
    definition: term.definition, 
    bgColorClass: index % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
  }));

  const pageAlertTitleKey = 'glossarioPage.alert.title';
  const pageAlertDescriptionKey = 'glossarioPage.alert.description';


  return (
    <SectionContainer>
      <PageHeader
        title={<><BookOpenText className="inline-block h-10 w-10 mr-3 text-primary" /><span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('glossarioPage.page.title', t) }}/> 📚</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('glossarioPage.page.subtitle', t) }} />}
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

      {glossaryTerms && glossaryTerms.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
               <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('glossarioPage.termSectionTitle', t) }} />
            </h2>
          </AnimatedScrollWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {glossaryTerms.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <Card className={cn(
                  "h-full flex flex-col hover:shadow-xl transition-shadow duration-300 shadow-md",
                  item.bgColorClass || 'bg-card'
                  )}>
                  <CardHeader className="p-6">
                    <CardTitle className="text-xl font-bold text-primary flex items-center">
                        <CheckCircle size={20} className="mr-2.5 text-green-600 dark:text-green-500 shrink-0" /> 
                        <span dangerouslySetInnerHTML={{ __html: applyMarkup(item.name) }} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-6 pt-0">
                    <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: applyMarkup(item.definition) }} />
                  </CardContent>
                </Card>
              </AnimatedScrollWrapper>
            ))}
          </div>
        </>
      ) : (
        !getFormattedHtmlByKey(pageAlertTitleKey, t) && ( 
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtmlByKey('glossarioPage.noTerms', t) }} />
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
