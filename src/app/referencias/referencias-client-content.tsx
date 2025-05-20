
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, Building, FileText, Users, ShieldAlert, CheckCircle, Library } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

interface ReferenceItem {
  id: string;
  titleKey: string;
  authorKey: string;
  summaryKey: string;
  url: string;
  typeKey: string;
  year?: number;
}

interface ReferenceCategory {
  id: string;
  iconName: string;
  titleKey: string;
  descriptionKey?: string;
  items: ReferenceItem[];
  bgColorClass?: string;
}

const iconMap: { [key: string]: LucideIcon } = {
  Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, Building, FileText, Users, ShieldAlert, Library, CheckCircle
};

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  console.warn(`[ReferenciasClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};


export default function ReferenciasClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const rawCategoriesFromT: any[] = Array.isArray(t('referenciasPage.categories')) ? t('referenciasPage.categories') : [];
  const iconMapTranslations: Record<string, string> = typeof t('referenciasPage.iconMap') === 'object' && t('referenciasPage.iconMap') !== null ? t('referenciasPage.iconMap') : {};


  const detailedReferenceCategories: ReferenceCategory[] = rawCategoriesFromT.map((cat: any, index: number) => {
    const categoryId = cat.id || `category-${index}`; // Use existing ID or generate one
    const itemsArray = Array.isArray(t(`referenciasPage.categories.${categoryId}.items`)) ? t(`referenciasPage.categories.${categoryId}.items`) : [];
    
    return {
      id: categoryId,
      iconName: cat.iconName || iconMapTranslations[categoryId] || "BookOpenCheck", // Use existing iconName or fallback
      titleKey: cat.titleKey || `referenciasPage.categories.${categoryId}.title`,
      descriptionKey: cat.descriptionKey || `referenciasPage.categories.${categoryId}.description`,
      items: itemsArray.map((item: any, itemIndex: number) => {
        const itemId = item.id || `item-${itemIndex}`; // Use existing item ID or generate one
        return {
          id: itemId,
          titleKey: item.titleKey || `referenciasPage.categories.${categoryId}.items.${itemId}.title`,
          authorKey: item.authorKey || `referenciasPage.categories.${categoryId}.items.${itemId}.author`,
          summaryKey: item.summaryKey || `referenciasPage.categories.${categoryId}.items.${itemId}.summary`,
          url: item.url,
          typeKey: item.typeKey || `referenciasPage.categories.${categoryId}.items.${itemId}.type`,
          year: item.year
        };
      }),
      bgColorClass: index % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
    };
  });

  const notaTitleKey = 'referenciasPage.nota.title';
  const notaParagraphKey = 'referenciasPage.nota.paragraph';

  const NotaIcon = iconMap[t('referenciasPage.iconMap.defaultIcon') as string] || BookOpenCheck;

  return (
    <SectionContainer>
      <PageHeader
        title={<><Library className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.page.title', t) }} /> 📚</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.page.subtitle', t) }} />}
      />

      {detailedReferenceCategories.length > 0 ? (
        <div className="space-y-12">
          {detailedReferenceCategories.map((category, categoryIndex) => {
             const IconComponent = iconMap[category.iconName] || BookOpenCheck;
             const categoryDescription = category.descriptionKey ? getFormattedHtml(category.descriptionKey, t) : null;
             const categoryTitle = getFormattedHtml(category.titleKey, t);

            return (
            <AnimatedScrollWrapper key={category.id} delay={categoryIndex * 0.1}>
              <Card className={cn(
                "hover:shadow-xl transition-shadow duration-300 shadow-md",
                category.bgColorClass || 'bg-card'
                )}>
                <CardHeader className="p-6">
                  <div className="flex items-center mb-2">
                    <IconComponent size={32} className="mr-3 text-primary"/>
                    <CardTitle className="text-2xl font-bold">
                      <span dangerouslySetInnerHTML={{ __html: categoryTitle }} />
                    </CardTitle>
                  </div>
                  {categoryDescription && (
                    <CardDescription className="text-md leading-relaxed">
                      <span dangerouslySetInnerHTML={{ __html: categoryDescription }} />
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  {category.items && category.items.length > 0 ? (
                    <ul className="space-y-6">
                      {category.items.map((item, itemIndex) => (
                        <AnimatedScrollWrapper key={item.id} animation="fade-in" delay={(itemIndex * 0.05) + (categoryIndex * 0.1)}>
                          <li className="pb-6 border-b last:border-b-0 border-border/50">
                            <div className="flex justify-between items-start mb-1">
                              <Link
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group hover-scale-103"
                                aria-label={t('referenciasPage.accessLinkTitle', { title: t(item.titleKey) })}
                              >
                                <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center">
                                  <CheckCircle size={18} className="mr-2 text-green-600 shrink-0" />
                                  <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.titleKey, t) }} />
                                  <ExternalLink size={16} className="ml-1.5 inline-block opacity-70 group-hover:opacity-100 transition-opacity shrink-0" />
                                </h4>
                              </Link>
                              <Badge variant="outline" className="ml-2 shrink-0">
                                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.typeKey, t) }} />
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              <strong className="font-medium text-foreground/80">
                                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.authorInstitutionLabel', t) }} />
                              </strong> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.authorKey, t) }} />
                              {item.year && (
                                <span className="ml-2 text-xs">(<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.publishedInLabel', t) }} /> {item.year})</span>
                              )}
                            </p>
                            <p className="text-sm text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml(item.summaryKey, t) }}/>
                          </li>
                        </AnimatedScrollWrapper>
                      ))}
                    </ul>
                  ) : (
                     <AnimatedScrollWrapper>
                        <p className="text-muted-foreground">
                          <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.noReferencesInCategory', t) }} />
                        </p>
                    </AnimatedScrollWrapper>
                  )}
                </CardContent>
              </Card>
            </AnimatedScrollWrapper>
          )})}
        </div>
      ) : (
        <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.noCategories', t) }} />
            </p>
        </AnimatedScrollWrapper>
      )}


      {t(notaTitleKey) && (
        <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg text-center shadow-md" delay={(detailedReferenceCategories.length || 0) * 0.1}>
            <div className="max-w-3xl mx-auto">
              <h3 className="text-xl font-bold mb-3 text-foreground flex items-center justify-center">
                  <NotaIcon size={24} className="mr-3 text-primary"/> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(notaTitleKey, t) }}/>
              </h3>
              <blockquote className="text-muted-foreground leading-relaxed">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(notaParagraphKey, t) }}/>
              </blockquote>
            </div>
        </AnimatedScrollWrapper>
      )}
    </SectionContainer>
  );
}
