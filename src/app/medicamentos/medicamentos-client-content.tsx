
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Info, CheckCircle, FlaskConical, Thermometer, ShieldCheck, ListChecks } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

interface MedicationDisplayData {
  id: string;
  name: string;
  description: string;
  topics: { titleKey: string; itemsKey: string; icon: JSX.Element }[];
  originalImageSrc: string;
  aiHint: string;
  bgColorClass?: string;
}

const medicationsBaseDetails = [
  { 
    id: "semaglutida", 
    aiHint: "modern medicine vial", 
    placeholderImage: "https://placehold.co/600x400.png",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  { 
    id: "liraglutida", 
    aiHint: "sleek injection pen", 
    placeholderImage: "https://placehold.co/600x400.png",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  { 
    id: "sibutramina", 
    aiHint: "pharmaceutical pills bottle", 
    placeholderImage: "https://placehold.co/600x400.png",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  { 
    id: "anfepramona",
    aiHint: "assorted medical capsules", 
    placeholderImage: "https://placehold.co/600x400.png",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
];

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  console.warn(`[MedicamentosClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : ''; 
};

const getFormattedListHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string[] => {
  const rawItems = tFunction(textKey);
  if (Array.isArray(rawItems)) {
    return rawItems.map(item => {
      if (typeof item === 'string') {
        return item
          .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
          .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
      }
      return ''; // Fallback for non-string items in array
    });
  }
  console.warn(`[MedicamentosClientContent] Translation for list key '${textKey}' was not an array. Received:`, rawItems);
  return [];
};


export default function MedicamentosClientContent() {
  const { t, language } = useLanguage();
  const [medicationData, setMedicationData] = useState<MedicationDisplayData[]>([]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const initialData = medicationsBaseDetails.map(medBase => {
      const name = t(`medicamentosPage.medications.${medBase.id}.name`);
      const description = t(`medicamentosPage.medications.${medBase.id}.description`); // This is a key for a string
      
      const topics = [
        { 
          titleKey: 'medicamentosPage.medicationCard.substancesTitle', 
          itemsKey: `medicamentosPage.medications.${medBase.id}.substances`, // This is a key for an array of strings
          icon: <FlaskConical className="w-5 h-5 mr-2 text-primary" />
        },
        { 
          titleKey: 'medicamentosPage.medicationCard.effectsTitle', 
          itemsKey: `medicamentosPage.medications.${medBase.id}.effects`, // Key for array
          icon: <Thermometer className="w-5 h-5 mr-2 text-destructive" />
        },
        { 
          titleKey: 'medicamentosPage.medicationCard.regulationsTitle', 
          itemsKey: `medicamentosPage.medications.${medBase.id}.regulations`, // Key for array
          icon: <ShieldCheck className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
        },
      ];

      return {
        id: medBase.id,
        name,
        description, // This will be used by getFormattedHtml
        topics,
        originalImageSrc: medBase.placeholderImage,
        aiHint: medBase.aiHint,
        bgColorClass: medBase.bgColorClass,
      };
    });
    setMedicationData(initialData);
  }, [t, language]);

  return (
    <SectionContainer>
      <PageHeader
        title={<><FlaskConical className="inline-block h-10 w-10 mr-3 text-primary" /> {t('medicamentosPage.page.title')} 🧪</>}
        subtitle={t('medicamentosPage.page.subtitle')}
      />

      <div className="grid md:grid-cols-2 gap-8">
        {medicationData.map((med, index) => (
          <AnimatedScrollWrapper key={med.id} delay={index * 0.1}>
            <Card className={cn(
              "h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md",
              med.bgColorClass || 'bg-card'
              )}>
              <CardHeader className="p-6">
                <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden bg-muted">
                  <Image
                    src={med.originalImageSrc}
                    alt={t('medicamentosPage.medicationCard.imageAlt', { medicationName: med.name })}
                    fill
                    objectFit="cover"
                    className="group-hover-scale-102 transition-transform"
                    data-ai-hint={med.aiHint}
                  />
                </div>
                <CardTitle className="text-2xl font-bold">{med.name}</CardTitle>
                <CardDescription className="mt-1 leading-relaxed">
                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(med.description, t) }} />
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                {med.topics.map(topic => {
                  // For itemsKey, we expect an array of strings from t()
                  const itemsArray = t(topic.itemsKey); 
                  const regulationsArray = Array.isArray(itemsArray) ? itemsArray.map(item => typeof item === 'string' ? item : '') : [];


                  if (regulationsArray.length === 0 && topic.titleKey !== 'medicamentosPage.medicationCard.regulationsTitle') return null;

                  return (
                    <div key={topic.titleKey} className="mt-4">
                      <h3 className={cn(
                        "font-semibold text-lg mb-2 flex items-center",
                        topic.titleKey.includes('effects') ? 'text-destructive' : 
                        topic.titleKey.includes('regulations') ? 'text-green-600 dark:text-green-400' : 'text-primary'
                      )}>
                        {topic.icon} {t(topic.titleKey)}
                      </h3>
                      {topic.titleKey === 'medicamentosPage.medicationCard.regulationsTitle' ? (
                        <div className="flex flex-wrap gap-2">
                          {regulationsArray.map((reg: string, regIdx: number) => (
                            <Badge key={regIdx} variant={
                              reg.toLowerCase().includes(t('keywords.banned', {defaultValue: "banid"}).toLowerCase()) || 
                              reg.toLowerCase().includes(t('keywords.restricted', {defaultValue: "restrit"}).toLowerCase()) ? 
                              "destructive" : "secondary"
                            }>
                              {reg}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {getFormattedListHtml(topic.itemsKey, t).map((itemHtml: string, itemIdx: number) => (
                            <li key={itemIdx} className="flex items-start">
                              <CheckCircle className="w-4 h-4 mr-2 mt-1 text-primary shrink-0" />
                              <span dangerouslySetInnerHTML={{ __html: itemHtml }} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </CardContent>
              <CardFooter className="p-6 pt-2">
                <p className="text-xs text-muted-foreground italic flex items-start">
                  <Info size={16} className="mr-2 mt-0.5 shrink-0" />
                  <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('medicamentosPage.medicationCard.footerNote', t) }}/>
                </p>
              </CardFooter>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>
      
      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg shadow-md" delay={medicationData.length * 0.1}>
        <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center">
          <ListChecks className="w-7 h-7 mr-3 text-primary" /> {t('medicamentosPage.importantConsiderations.title')}
        </h2>
        <blockquote className="pl-4 border-l-4 border-primary italic text-muted-foreground my-4">
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('medicamentosPage.importantConsiderations.quote', t) }}/>
        </blockquote>
         <p className="text-muted-foreground mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml('medicamentosPage.importantConsiderations.paragraph1', t) }} />
         <p className="text-muted-foreground mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml('medicamentosPage.importantConsiderations.paragraph2', t) }} />
         <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: getFormattedHtml('medicamentosPage.importantConsiderations.paragraph3', t) }} />
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
