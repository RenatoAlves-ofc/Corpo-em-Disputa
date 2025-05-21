
"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"; // Added this line
import { 
  ExternalLink, Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, 
  Building, FileText, Users, ShieldAlert, CheckCircle, Library, FlaskConical, Scroll, 
  Gavel, Landmark, Users2, MessageCircle, Newspaper, Film, Info, FileArchive, BookMarked, MessageCircleQuestion, ListChecks, HeartHandshake
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"; // Added Button for "Ver resumo" placeholder

interface ReferenceItemDetail {
  id: string;
  author: string; 
  title: string;  
  link: string;
  description: string; 
  type: string; 
  itemIcon: JSX.Element;
  year?: string | number; 
  publisher?: string;
}

interface ReferenceCategoryDetail {
  id: string;
  title: string; 
  icon: JSX.Element;
  accentColorClass: string;
  items: ReferenceItemDetail[];
  description?: string; // Optional description for the category
}

// Specific icons for main categories
const categoryIconMap: { [key: string]: LucideIcon } = {
  FlaskConical,     // scientific
  Gavel,            // legal
  Landmark,         // sociocultural
  Newspaper,        // mediaticas
  FileArchive,      // Placeholder for 'documentos'
  BookMarked,       // Placeholder for 'livros'
  MessageCircleQuestion, // Placeholder for 'opinião'
  ListChecks,       // Placeholder for 'protocolos'
  HeartHandshake,   // Placeholder for 'institucional' (like CFM, AMB)
  Library,          // default for page title
  BookOpenCheck,    // default fallback for category icon
};

// General icons for items within categories or types
const itemGeneralIconMap: { [key: string]: LucideIcon } = {
  FileText,         // default item icon
  Scroll,           // for documents, articles
  Pill,             // for medical/pharma related
  Building,         // for institutions (like Ministério da Saúde, OMS)
  Users,            // for societal studies
  ShieldAlert,      // for warnings, legal alerts
  CheckCircle,      // for verified facts, guidelines
  Tv,               // for media content (reportagens)
  Brain,            // for psychological/philosophical content
  Scale,            // for legal/ethical balance (can also be Gavel)
  BarChart3,        // for data/statistics
  MessageSquareText,// for opinions, reports
  Film,             // for documentaries
  BookOpenCheck,    // for books/publications
  Info,             // generic info
  ExternalLink,     // for external links
};


// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string | number>) => any, replacementsArg?: Record<string, string | number>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[ReferenciasClientContent] getFormattedHtml called with invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey, replacementsArg);

  if (typeof rawText === 'string') {
    // Only apply markdown if a translation was found and it's not a fallback key itself
    if (rawText !== textKey || !textKey.startsWith('referenciasPage.') ) { // Added check to avoid formatting keys
        return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    return rawText; // Return rawText (which is the key) if no translation found for this specific namespace
  }
  // console.warn(`[ReferenciasClientContent] Translation for key '${textKey}' was NOT a string. Received:`, rawText, `Type: ${typeof rawText}. Fallback to key.`);
  return textKey; 
};


export default function ReferenciasClientContent() {
  const { t, language, isLoadingTranslations } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const categories: ReferenceCategoryDetail[] = useMemo(() => {
    // console.log('[ReferenciasClientContent] useMemo for categories triggered. isLoadingTranslations:', isLoadingTranslations, 'Language:', language);
    if (isLoadingTranslations) {
      // console.log('[ReferenciasClientContent] Still loading translations, returning empty categories.');
      return [];
    }

    const catsData = t('referenciasPage.categories');
    // console.log('[ReferenciasClientContent] Data from t("referenciasPage.categories"):', JSON.stringify(catsData, null, 2));

    if (!Array.isArray(catsData)) {
      console.warn('[ReferenciasClientContent] t("referenciasPage.categories") did not return an array. Received type:', typeof catsData, 'Value:', catsData);
      return [];
    }
    
    if (catsData.length === 0 && !isLoadingTranslations) {
        // console.warn('[ReferenciasClientContent] "referenciasPage.categories" is an empty array in translations.');
    }

    return catsData.map((catDef: any) => {
      const CategoryIconComponent = categoryIconMap[catDef.iconName] || BookOpenCheck;
      const itemsData = Array.isArray(catDef.items) ? catDef.items : [];
      
      if (!Array.isArray(catDef.items)) {
        // console.warn(`[ReferenciasClientContent] Category "${catDef.id}" items is not an array. Received:`, catDef.items);
      }

      return {
        id: catDef.id,
        title: getFormattedHtml(`referenciasPage.categoryTitles.${catDef.id}`, t) || catDef.title, // Fallback to catDef.title if key not found
        icon: <CategoryIconComponent size={28} className={cn("mr-3", catDef.accentColorClass || "text-primary")} />,
        accentColorClass: catDef.accentColorClass || "text-primary",
        description: catDef.descriptionKey ? getFormattedHtml(catDef.descriptionKey, t) : undefined,
        items: itemsData.map((itemDef: any) => {
          const ItemIconComponent = itemGeneralIconMap[itemDef.itemIconName] || FileText;
          return {
            id: itemDef.id,
            author: getFormattedHtml(itemDef.authorKey, t),
            title: getFormattedHtml(itemDef.titleKey, t),
            link: itemDef.link,
            description: getFormattedHtml(itemDef.descriptionKey, t),
            type: getFormattedHtml(itemDef.typeKey, t) || (typeof itemDef.type === 'string' ? itemDef.type : ''),
            itemIcon: <ItemIconComponent size={18} className="mr-2.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />,
            year: itemDef.year,
            publisher: itemDef.publisherKey ? getFormattedHtml(itemDef.publisherKey, t) : undefined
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

  const placeholderFilter = getFormattedHtml('referenciasPage.interactiveFeatures.filterPlaceholder', t);
  const placeholderExport = getFormattedHtml('referenciasPage.interactiveFeatures.exportPlaceholder', t);
  const placeholderTip = getFormattedHtml('referenciasPage.interactiveFeatures.tipPlaceholder', t);
  const tipContent = getFormattedHtml('referenciasPage.interactiveFeatures.tipContentExample', t);


  // console.log('[ReferenciasClientContent] Render. isLoading:', isLoadingTranslations, 'Categories count:', categories.length);

  return (
    <SectionContainer>
      <PageHeader
        title={<><Library className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: pageTitle }} /> 📚</>}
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
          <CardContent className="text-sm text-muted-foreground text-center space-y-2">
            <p dangerouslySetInnerHTML={{ __html: placeholderFilter }} />
            <p dangerouslySetInnerHTML={{ __html: placeholderExport }} />
            <div className="pt-2">
              <p className="font-semibold text-foreground" dangerouslySetInnerHTML={{ __html: placeholderTip }} />
              <blockquote className="mt-1 italic" dangerouslySetInnerHTML={{ __html: tipContent }} />
            </div>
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
            <p className="text-muted-foreground text-center py-10 text-lg">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.noCategories', t) }} />
            </p>
        </AnimatedScrollWrapper>
      )}

      {!isLoadingTranslations && categories.length > 0 && (
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <AnimatedScrollWrapper key={category.id} delay={0.3 + categoryIndex * 0.15}>
              <section aria-labelledby={`category-title-${category.id}`} className={cn(
                  "p-6 md:p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300",
                  categoryIndex % 2 === 0 ? "bg-block-pink dark:bg-block-pink" : "bg-block-blue dark:bg-block-blue"
                )}>
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h3 id={`category-title-${category.id}`} className={cn("text-2xl font-bold", category.accentColorClass)} dangerouslySetInnerHTML={{ __html: category.title }} />
                </div>
                {category.description && (
                    <p className="mb-6 text-muted-foreground italic" dangerouslySetInnerHTML={{ __html: category.description }} />
                )}
                {category.items && category.items.length > 0 ? (
                  <ul className="space-y-6">
                    {category.items.map((item, itemIndex) => (
                        <AnimatedScrollWrapper key={item.id} animation="fade-in" delay={(itemIndex * 0.05)}>
                        <li className="pb-6 border-b border-border/30 last:border-b-0 group">
                            <article>
                            <h4 className="text-lg font-semibold text-foreground mb-1 flex items-start">
                                {item.itemIcon}
                                <Link
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline hover:text-primary transition-colors"
                                aria-describedby={`item-desc-${item.id}`}
                                >
                                <span dangerouslySetInnerHTML={{ __html: item.title }} /> <ExternalLink size={15} className="inline-block ml-1 opacity-70 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            </h4>
                            {(item.author || item.year || item.publisher) && (
                                <p className="text-sm text-muted-foreground mb-1.5">
                                {item.author && <span dangerouslySetInnerHTML={{ __html: item.author }} />}
                                {item.author && (item.year || item.publisher) ? ". " : ""}
                                {item.year && <span>({item.year})</span>}
                                {item.year && item.publisher ? ". " : ""}
                                {item.publisher && <span dangerouslySetInnerHTML={{ __html: item.publisher }} />}
                                </p>
                            )}
                            <CardDescription id={`item-desc-${item.id}`} className="text-sm text-foreground/80 leading-relaxed mb-2" dangerouslySetInnerHTML={{ __html: item.description }} />
                            <div className="flex items-center justify-between mt-3">
                                <Badge variant="secondary" className={cn(category.accentColorClass, "bg-opacity-20 border-opacity-40", category.accentColorClass?.replace('text-', 'border-'))}>
                                    <span dangerouslySetInnerHTML={{ __html: item.type }} />
                                </Badge>
                                <Button variant="link" size="sm" className={cn("p-0 h-auto text-xs", category.accentColorClass)} disabled>
                                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('referenciasPage.interactiveFeatures.viewSummaryPlaceholder', t) }} />
                                </Button>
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
          <Alert className="bg-card shadow-md border-primary/30">
            <Info className="h-5 w-5 text-primary" />
            {disclaimerTitle && <AlertTitle className="font-semibold text-primary" dangerouslySetInnerHTML={{ __html: disclaimerTitle }} />}
            <AlertDescription className="text-foreground/80" dangerouslySetInnerHTML={{ __html: disclaimerText }} />
          </Alert>
        </AnimatedScrollWrapper>
      )}
    </SectionContainer>
  );
}
