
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

interface GlossaryTerm {
  id: string;
  nameKey: string;
  definitionKey: string;
  bgColorClass?: string;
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
  console.warn(`[GlossarioClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};


export default function GlossarioClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const termsFromT = Array.isArray(t('glossarioPage.terms')) ? t('glossarioPage.terms') : [];
  const glossaryTerms: GlossaryTerm[] = termsFromT.map((term: any, index: number) => ({
    id: term.id,
    nameKey: term.nameKey,
    definitionKey: term.definitionKey,
    bgColorClass: index % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
  }));

  const pageAlertTitleKey = 'glossarioPage.alert.title';
  const pageAlertDescriptionKey = 'glossarioPage.alert.description';


  return (
    <SectionContainer>
      <PageHeader
        title={<><BookOpenText className="inline-block h-10 w-10 mr-3 text-primary" /><span dangerouslySetInnerHTML={{ __html: getFormattedHtml('glossarioPage.page.title', t) }}/> 📚</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('glossarioPage.page.subtitle', t) }} />}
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

      {glossaryTerms && glossaryTerms.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
               <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('glossarioPage.termSectionTitle', t) }} />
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
                        <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.nameKey, t) }} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-6 pt-0">
                    <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.definitionKey, t) }} />
                  </CardContent>
                </Card>
              </AnimatedScrollWrapper>
            ))}
          </div>
        </>
      ) : (
        !t(pageAlertTitleKey) && (
          <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('glossarioPage.noTerms', t) }} />
            </p>
          </AnimatedScrollWrapper>
        )
      )}
    </SectionContainer>
  );
}
