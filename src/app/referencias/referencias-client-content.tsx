
"use client";

import React, { useEffect, useMemo } from "react"; 
import Link from "next/link";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  ExternalLink, Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, 
  Building, FileText, Users, ShieldAlert, CheckCircle, Library, FlaskConical, Scroll, 
  Gavel, Landmark, Users2, MessageCircle, Newspaper, Film, Info, FileArchive, BookMarked, MessageCircleQuestion, ListChecks, HeartHandshake, Download, Quote
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ReferenceItemDetail {
  id: string;
  author?: string; 
  title: string;  
  link: string;
  description?: string; 
  type: string; 
  itemIcon?: JSX.Element;
  year?: string | number; 
  publisher?: string;
  linkTextKey?: string; // This will be the final HTML string for the link text
  categoryIcon?: JSX.Element; 
  quote?: string; 
  number?: string; 
  actionText?: string; // For "Ver resumo" etc.
}

interface ReferenceCategoryDetail {
  id: string;
  title: string; 
  icon: JSX.Element;
  accentColorClass: string;
  items: ReferenceItemDetail[];
  description?: string; 
}

const categoryIconMap: { [key: string]: LucideIcon } = {
  FlaskConical,     // scientific
  Gavel,            // legal
  Landmark,         // sociocultural (changed from Brain)
  Newspaper,        // mediaticas
  Library,          // default for page title
  BookOpenCheck,    // default fallback for category icon
};

const itemGeneralIconMap: { [key: string]: LucideIcon } = {
  FileText, Scroll, Pill, Building, Users, ShieldAlert, CheckCircle, Tv, Brain, Scale, BarChart3, 
  MessageSquareText, Film, BookOpenCheck, Info, ExternalLink, Gavel, Library, Newspaper, FileArchive, 
  BookMarked, Download, Quote, Landmark, Users2, MessageCircle, ListChecks, HeartHandshake
};

// Simplified and robust getFormattedHtml for this component
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string | number>) => any, replacementsArg?: Record<string, string | number>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[ReferenciasClientContent] getFormattedHtml called with invalid key: ${textKey}`);
    return '';
  }
  const rawTranslation = tFunction(textKey, replacementsArg);

  if (typeof rawTranslation === 'string') {
    // Always attempt to apply markdown replacements to the string obtained from tFunction.
    return rawTranslation
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  
  // console.warn(`[ReferenciasClientContent] Expected string from tFunction for key '${textKey}', but received type ${typeof rawTranslation}. Value:`, rawTranslation);
  return String(textKey); // Fallback: return the original key as a string.
};


export default function ReferenciasClientContent() {
  const { t, language, isLoadingTranslations } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const categories: ReferenceCategoryDetail[] = useMemo(() => {
    // console.log("[ReferenciasClientContent] Recalculating categories. isLoadingTranslations:", isLoadingTranslations, "Language:", language);
    if (isLoadingTranslations) {
      // console.log("[ReferenciasClientContent] Translations are loading, returning empty categories.");
      return [];
    }

    const catsData = t('referenciasPage.categories');
    // console.log("[ReferenciasClientContent] catsData from t:", JSON.stringify(catsData));

    if (!Array.isArray(catsData)) {
      // console.warn('[ReferenciasClientContent] t("referenciasPage.categories") did not return an array. Received type:', typeof catsData, 'Value:', catsData);
      return [];
    }
    
    return catsData.map((catDef: any) => {
      const CategoryIconComponent = categoryIconMap[catDef.iconName] || BookOpenCheck;
      const itemsData = Array.isArray(catDef.items) ? catDef.items : [];
      
      return {
        id: catDef.id,
        title: getFormattedHtml(`referenciasPage.categoryTitles.${catDef.id}`, t) || catDef.titleKey,
        icon: <CategoryIconComponent size={28} className={cn("mr-3 shrink-0", catDef.accentColorClass || "text-primary")} />,
        accentColorClass: catDef.accentColorClass || "text-primary",
        description: catDef.descriptionKey ? getFormattedHtml(catDef.descriptionKey, t) : undefined,
        items: itemsData.map((itemDef: any) => {
          const ItemIconComponent = itemGeneralIconMap[itemDef.itemIconName] || FileText;
          return {
            id: itemDef.id,
            author: itemDef.authorKey ? getFormattedHtml(itemDef.authorKey, t) : undefined,
            title: getFormattedHtml(itemDef.titleKey, t),
            link: itemDef.link,
            description: itemDef.descriptionKey ? getFormattedHtml(itemDef.descriptionKey, t) : undefined,
            type: getFormattedHtml(itemDef.typeKey, t) || (typeof itemDef.type === 'string' ? itemDef.type : ''),
            itemIcon: <ItemIconComponent size={18} className="mr-2.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />,
            year: itemDef.year,
            publisher: itemDef.publisherKey ? getFormattedHtml(itemDef.publisherKey, t) : undefined,
            linkTextKey: itemDef.linkTextKey ? getFormattedHtml(itemDef.linkTextKey, t) : getFormattedHtml('referenciasPage.linkTexts.default', t), // Changed from readMore
            quote: itemDef.quoteKey ? getFormattedHtml(itemDef.quoteKey, t) : undefined,
            number: itemDef.numberKey ? getFormattedHtml(itemDef.numberKey, t) : undefined,
            actionText: itemDef.actionTextKey ? getFormattedHtml(itemDef.actionTextKey, t) : undefined,
          };
        })
      };
    });
  }, [t, language, isLoadingTranslations]);

  const pageTitle = getFormattedHtml('referenciasPage.page.title', t);
  const pageSubtitle = getFormattedHtml('referenciasPage.page.subtitle', t);
  const introductionText = getFormattedHtml('referenciasPage.introduction', t);
  const disclaimerTitle = getFormattedHtml('referenciasPage.disclaimer.title', t);
  const disclaimerText = getFormattedHtml('referenciasPage.disclaimer.text', t);

  const filterPlaceholder = getFormattedHtml('referenciasPage.interactiveFeatures.filterPlaceholder', t);
  const exportPlaceholder = getFormattedHtml('referenciasPage.interactiveFeatures.exportPlaceholder', t);
  const tipTitle = getFormattedHtml('referenciasPage.interactiveFeatures.tipTitle', t); // Renamed from tipPlaceholder
  const tipContent = getFormattedHtml('referenciasPage.interactiveFeatures.tipContent', t); // Renamed from tipContentExample
  const viewSummaryPlaceholder = getFormattedHtml('referenciasPage.linkTexts.viewSummary', t); // Centralized "Ver resumo"

  // console.log("[ReferenciasClientContent] Final categories to render:", JSON.stringify(categories.map(c => ({ id: c.id, title: c.title, itemsCount: c.items.length }))));


  return (
    <SectionContainer>
      <PageHeader
        title={<><Library className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: pageTitle }} /></>}
        subtitle={pageSubtitle ? <span dangerouslySetInnerHTML={{ __html: pageSubtitle }} /> : undefined}
      />

      {introductionText && (
        <AnimatedScrollWrapper delay={0.1}>
          <div className="mb-12 p-6 bg-secondary dark:bg-card rounded-lg shadow-md text-center">
            <p className="text-lg leading-relaxed text-foreground/90" dangerouslySetInnerHTML={{ __html: introductionText }} />
          </div>
        </AnimatedScrollWrapper>
      )}
      
      <AnimatedScrollWrapper delay={0.2}>
        <Card className="mb-12 p-4 bg-card shadow">
          <CardHeader>
            <CardTitle className="text-lg text-center text-primary">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.interactiveFeatures.title', t) }} />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground text-center space-y-3">
            <p className="flex items-center justify-center gap-2"> <CheckCircle size={16} className="text-primary" /> <span dangerouslySetInnerHTML={{ __html: filterPlaceholder }} /></p>
            <p className="flex items-center justify-center gap-2"> <Download size={16} className="text-primary" /> <span dangerouslySetInnerHTML={{ __html: exportPlaceholder }} /></p>
            {tipTitle && tipContent && (
              <div className="pt-3 mt-3 border-t border-border/50">
                <blockquote className="text-xs italic border-l-2 border-primary/50 pl-2 text-left" dangerouslySetInnerHTML={{ __html: `<strong>${tipTitle}</strong> ${tipContent}`}} />
              </div>
            )}
          </CardContent>
        </Card>
      </AnimatedScrollWrapper>


      {isLoadingTranslations && (
        <div className="text-center py-10 text-muted-foreground">
          <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.loading', t) }} />
        </div>
      )}

      {!isLoadingTranslations && categories.length === 0 && (
        <AnimatedScrollWrapper>
            <Alert variant="destructive" className="shadow-md">
                <Info className="h-5 w-5" />
                <AlertTitle><span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.noCategoriesError.title', t) }} /></AlertTitle>
                <AlertDescription>
                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.noCategoriesError.description', t) }} />
                </AlertDescription>
            </Alert>
        </AnimatedScrollWrapper>
      )}

      {!isLoadingTranslations && categories.length > 0 && (
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <AnimatedScrollWrapper key={category.id} delay={0.3 + categoryIndex * 0.1}>
              <section aria-labelledby={`category-title-${category.id}`} className={cn(
                  "p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300",
                  categoryIndex % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
                )}>
                <div className="flex items-center mb-4 pb-4 border-b border-border/50">
                  {React.cloneElement(category.icon, { className: cn("mr-3 w-8 h-8 shrink-0", category.accentColorClass)})}
                  <h3 id={`category-title-${category.id}`} className={cn("text-2xl font-bold", category.accentColorClass)} dangerouslySetInnerHTML={{ __html: category.title }} />
                </div>
                {category.description && (
                    <p className="mb-6 text-muted-foreground italic" dangerouslySetInnerHTML={{ __html: category.description }} />
                )}
                {category.items && category.items.length > 0 ? (
                  <ul className="space-y-6">
                    {category.items.map((item, itemIndex) => (
                        <AnimatedScrollWrapper key={item.id} animation="fade-in" delay={(itemIndex * 0.05)}>
                        <li className="pb-4 border-b border-border/20 last:border-b-0 group bg-card/50 dark:bg-card/30 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                            <article>
                            <div className="flex items-start mb-1.5">
                                {item.itemIcon && React.cloneElement(item.itemIcon, { className: cn("mr-2.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1", item.itemIcon.props.className || 'w-5 h-5')})}
                                <h4 className="text-lg font-semibold text-foreground">
                                    <span dangerouslySetInnerHTML={{ __html: item.title }} />
                                    {item.number && <span className="ml-2 text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.number }} />}
                                </h4>
                            </div>
                            
                            {(item.author || item.year || item.publisher) && (
                                <p className="text-sm text-muted-foreground mb-1.5 ml-7">
                                  <span dangerouslySetInnerHTML={{ __html: item.author || "" }} />
                                  {item.author && (item.year || item.publisher) ? ". " : ""}
                                  {item.year && <span>({item.year}).</span>}
                                  {item.year && item.publisher ? " " : ""}
                                  {item.publisher && <span dangerouslySetInnerHTML={{ __html: item.publisher }} />}
                                </p>
                            )}

                            {item.quote && (
                               <blockquote className="ml-7 my-3 pl-3 border-l-2 border-primary/70 italic text-sm text-foreground/80 bg-background/50 p-2 rounded-r-md" dangerouslySetInnerHTML={{ __html: item.quote}} />
                            )}
                            
                            {item.description && (
                                <div className="text-sm text-foreground/80 leading-relaxed mb-3 ml-7 space-y-1" dangerouslySetInnerHTML={{ __html: item.description }} />
                            )}
                            
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-3 ml-0 sm:ml-7 gap-2">
                                <Badge variant="outline" className={cn("border-opacity-70 text-xs self-start sm:self-center py-1", category.accentColorClass?.replace('text-', 'border-'), category.accentColorClass?.replace('text-', 'text-'))}>
                                    <span dangerouslySetInnerHTML={{ __html: item.type }} />
                                </Badge>
                                <div className="flex items-center gap-3 flex-wrap">
                                    {item.actionText && (
                                        <Button variant="ghost" size="sm" className={cn("p-0 h-auto text-xs hover:underline", category.accentColorClass)} disabled>
                                           <Download size={14} className="mr-1" /> <span dangerouslySetInnerHTML={{ __html: item.actionText }} />
                                        </Button>
                                    )}
                                    <Button asChild variant="link" size="sm" className={cn("p-0 h-auto text-xs", category.accentColorClass)}>
                                        <Link href={item.link} target="_blank" rel="noopener noreferrer">
                                            <span dangerouslySetInnerHTML={{ __html: item.linkTextKey || getFormattedHtml('referenciasPage.linkTexts.default', t) }} /> <ExternalLink size={13} className="ml-1" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                            </article>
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
              </section>
            </AnimatedScrollWrapper>
          ))}
        </div>
      )}

      {disclaimerText && (
        <AnimatedScrollWrapper className="mt-16" delay={0.5 + (categories.length || 0) * 0.15}>
          <Alert className="bg-card shadow-lg border-primary/30">
            <Info className="h-5 w-5 text-primary" />
            {disclaimerTitle && <AlertTitle className="font-semibold text-primary" dangerouslySetInnerHTML={{ __html: disclaimerTitle }} />}
            <AlertDescription className="text-foreground/80" dangerouslySetInnerHTML={{ __html: disclaimerText }} />
          </Alert>
        </AnimatedScrollWrapper>
      )}
    </SectionContainer>
  );
}

    