
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, Building, FileText, Users, ShieldAlert } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";

interface ReferenceItem {
  id: string;
  title: string;
  author: string;
  summary: string;
  url: string;
  type: string; 
  year?: number;
}

interface ReferenceCategory {
  id: string;
  iconName: string; 
  title: string;
  description?: string;
  items: ReferenceItem[];
}

const iconMap: { [key: string]: JSX.Element } = {
  Pill: <Pill size={28} className="mr-3 text-primary"/>,
  Tv: <Tv size={28} className="mr-3 text-primary"/>,
  Brain: <Brain size={28} className="mr-3 text-primary"/>,
  Scale: <Scale size={28} className="mr-3 text-primary"/>,
  BarChart3: <BarChart3 size={28} className="mr-3 text-primary"/>,
  MessageSquareText: <MessageSquareText size={28} className="mr-3 text-primary"/>,
  Building: <Building size={28} className="mr-3 text-primary"/>,
  BookOpenCheck: <BookOpenCheck size={24} className="mr-3 text-primary"/>,
  FileText: <FileText size={28} className="mr-3 text-primary"/>,
  Users: <Users size={28} className="mr-3 text-primary"/>,
  ShieldAlert: <ShieldAlert size={28} className="mr-3 text-primary"/>,
};

export default function ReferenciasClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const categoriesFromT = t('referenciasPage.categories');
  const detailedReferenceCategories: ReferenceCategory[] = Array.isArray(categoriesFromT) ? categoriesFromT : [];
  
  const nota = t('referenciasPage.nota') || { title: "", paragraph: "" };

  return (
    <SectionContainer>
      <PageHeader
        title={t('referenciasPage.page.title')}
        subtitle={t('referenciasPage.page.subtitle')}
      />

      {detailedReferenceCategories.length > 0 ? (
        <div className="space-y-12">
          {detailedReferenceCategories.map((category, categoryIndex) => (
            <AnimatedScrollWrapper key={category.id} delay={categoryIndex * 0.1}>
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center mb-2">
                    {iconMap[category.iconName] || <BookOpenCheck size={28} className="mr-3 text-primary"/>} {/* Fallback icon */}
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                  </div>
                  {category.description && (
                    <CardDescription>{category.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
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
                                aria-label={t('referenciasPage.accessLinkTitle', { title: item.title })}
                              >
                                <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                  {item.title}
                                  <ExternalLink size={16} className="ml-1.5 inline-block opacity-70 group-hover:opacity-100 transition-opacity" />
                                </h4>
                              </Link>
                              <Badge variant="outline" className="ml-2 shrink-0">{item.type}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              <span className="font-medium text-foreground/80">{t('referenciasPage.authorInstitutionLabel')}</span> {item.author}
                              {item.year && (
                                <span className="ml-2 text-xs">({t('referenciasPage.publishedInLabel')} {item.year})</span>
                              )}
                            </p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                          </li>
                        </AnimatedScrollWrapper>
                      ))}
                    </ul>
                  ) : (
                     <AnimatedScrollWrapper>
                        <p className="text-muted-foreground">{t('referenciasPage.noReferencesInCategory')}</p>
                    </AnimatedScrollWrapper>
                  )}
                </CardContent>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
      ) : (
        <AnimatedScrollWrapper>
            <p className="text-muted-foreground text-center py-10">{t('referenciasPage.noCategories')}</p>
        </AnimatedScrollWrapper>
      )}


      {nota && nota.title && (
        <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg text-center" delay={(detailedReferenceCategories.length || 0) * 0.1}>
            <div className="max-w-3xl mx-auto">
              <h3 className="text-xl font-semibold mb-3 text-foreground flex items-center justify-center">
                  {iconMap["BookOpenCheck"] || <BookOpenCheck size={24} className="mr-3 text-primary"/>} {nota.title}
              </h3>
              <p className="text-muted-foreground">
                {nota.paragraph}
              </p>
            </div>
        </AnimatedScrollWrapper>
      )}
    </SectionContainer>
  );
}
    