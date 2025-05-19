
"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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

export default function GlossarioPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('glossarioPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('glossarioPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  const glossaryTerms: GlossaryTerm[] = (t('glossarioPage.terms') || []).map((term: any) => ({
    id: term.id,
    name: term.name, // Assuming 'name' is directly translated
    definition: term.definition // Assuming 'definition' is directly translated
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
        <AnimatedScrollWrapper>
          <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
            <BookOpenText className="w-7 h-7 mr-3 text-primary" /> {t('glossarioPage.termSectionTitle')}
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {glossaryTerms.map((item, index) => (
              <AnimatedScrollWrapper key={item.id} delay={index * 0.1}>
                <AccordionItem value={item.id}>
                  <AccordionTrigger className="text-lg hover:text-primary transition-colors">
                    {item.name}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed p-4 bg-card rounded-b-md">
                    {item.definition}
                     <p className="mt-3 text-xs italic text-muted-foreground/80">
                        [Esta é uma definição inicial. Pesquisas adicionais e referências serão adicionadas.]
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </AnimatedScrollWrapper>
            ))}
          </Accordion>
        </AnimatedScrollWrapper>
      ) : (
        !pageAlert?.title && ( // Only show this if there's no "Em Construção" alert
          <p className="text-muted-foreground text-center py-10">
            Nenhum termo no glossário no momento.
          </p>
        )
      )}
    </SectionContainer>
  );
}

    