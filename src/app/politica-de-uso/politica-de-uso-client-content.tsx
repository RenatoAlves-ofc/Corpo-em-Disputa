
"use client";

import React, { useEffect } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, FileText } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  if (typeof textKey !== 'string' || !textKey) {
    return '';
  }
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    // Only apply markdown if a translation was found and it's not a fallback key itself
     if (rawText !== textKey || !textKey.startsWith('navigation.') && !textKey.startsWith('footer.') && !textKey.startsWith('toast.')) {
      return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    return rawText; 
  }
  return textKey; // Fallback to the original key if rawText is not a string
};

export default function PoliticaDeUsoClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const sections = [
    { id: "acceptance", titleKey: "politicaDeUsoPage.sections.acceptance.title", contentKey: "politicaDeUsoPage.sections.acceptance.content" },
    { id: "contentUse", titleKey: "politicaDeUsoPage.sections.contentUse.title", contentKey: "politicaDeUsoPage.sections.contentUse.content" },
    { id: "liability", titleKey: "politicaDeUsoPage.sections.liability.title", contentKey: "politicaDeUsoPage.sections.liability.content" },
    { id: "externalLinks", titleKey: "politicaDeUsoPage.sections.externalLinks.title", contentKey: "politicaDeUsoPage.sections.externalLinks.content" },
    { id: "modifications", titleKey: "politicaDeUsoPage.sections.modifications.title", contentKey: "politicaDeUsoPage.sections.modifications.content" },
    // Removed contact section:
    // { id: "contact", titleKey: "politicaDeUsoPage.sections.contact.title", contentKey: "politicaDeUsoPage.sections.contact.content" },
  ];

  return (
    <SectionContainer>
      <PageHeader
        title={<><FileText className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('politicaDeUsoPage.page.title', t) }} /> </>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('politicaDeUsoPage.page.subtitle', t) }} />}
      />
      {getFormattedHtml('politicaDeUsoPage.alert.title', t) && (
         <AnimatedScrollWrapper>
            <Alert className="mb-10 bg-secondary dark:bg-card border-primary/30 shadow-md">
            <Info className="h-5 w-5 text-primary" />
            <AlertTitle className="text-primary font-semibold">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('politicaDeUsoPage.alert.title', t) }} />
            </AlertTitle>
            <AlertDescription className="text-foreground/80">
                 <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('politicaDeUsoPage.alert.description', t) }} />
            </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      <div className="space-y-8 max-w-3xl mx-auto">
        {sections.map((section, index) => (
          <AnimatedScrollWrapper key={section.id} delay={index * 0.1}>
            <article className="p-6 bg-card rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-3">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(section.titleKey, t) }} />
              </h2>
              <div className="prose prose-sm sm:prose-base dark:prose-invert text-muted-foreground leading-relaxed space-y-4">
                <p dangerouslySetInnerHTML={{ __html: getFormattedHtml(section.contentKey, t) }} />
              </div>
            </article>
          </AnimatedScrollWrapper>
        ))}
      </div>
    </SectionContainer>
  );
}
