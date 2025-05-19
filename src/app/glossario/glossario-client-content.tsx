
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpenText, Info, CheckCircle } from "lucide-react"; // Added CheckCircle
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import { cn } from "@/lib/utils"; // Added import

interface GlossaryTerm {
  id: string;
  name: string;
  definition: string;
  bgColorClass?: string;
}

export default function GlossarioClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const termsFromT = t('glossarioPage.terms');
  const glossaryTerms: GlossaryTerm[] = (Array.isArray(termsFromT) ? termsFromT : []).map((term: any, index: number) => ({
    id: term.id,
    name: term.name, 
    definition: term.definition,
    bgColorClass: index % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
  }));

  const pageAlert = t('glossarioPage.alert');

  return (
    <SectionContainer>
      <PageHeader
        title={<><BookOpenText className="inline-block h-10 w-10 mr-3 text-primary" />{t('glossarioPage.page.title')} 📚</>}
        subtitle={t('glossarioPage.page.subtitle')}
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

      {glossaryTerms && glossaryTerms.length > 0 ? (
        <>
          <AnimatedScrollWrapper>
            <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center justify-center">
               {t('glossarioPage.termSectionTitle')}
            </h2>
          </AnimatedScrollWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {glossaryTerms.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <Card className={cn(
                  "h-full flex flex-col hover:shadow-xl transition-shadow duration-300 shadow-md",
                  item.bgColorClass || 'bg-card'
                  )}>
                  <CardHeader className="p-6">
                    <CardTitle className="text-xl font-bold text-primary flex items-center">
                        <CheckCircle size={20} className="mr-2 text-green-600" /> {item.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-6 pt-0">
                    <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: item.definition.replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} />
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
