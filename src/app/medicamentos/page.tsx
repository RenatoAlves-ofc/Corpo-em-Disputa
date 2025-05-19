
"use client";

import Image from "next/image";
import type { Metadata } from "next";
import { useEffect } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ShieldCheck, Info } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";

interface MedicationData {
  id: string;
  imageSrc: string;
  aiHint: string;
}

const medicationsBaseData: MedicationData[] = [
  {
    id: "semaglutida",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "medicine vial"
  },
  {
    id: "liraglutida",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "injection pen"
  },
  {
    id: "sibutramina",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "pills bottle"
  },
  {
    id: "anfetaminas",
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "capsules medicine"
  },
];

export default function MedicamentosPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('medicamentosPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('medicamentosPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  const translatedMedications = medicationsBaseData.map(med => {
    const name = t(`medicamentosPage.medications.${med.id}.name`);
    const description = t(`medicamentosPage.medications.${med.id}.description`);
    // Ensure risks and regulations are treated as arrays. Fallback to empty array if not found or not an array.
    let risks = t(`medicamentosPage.medications.${med.id}.risks`);
    if (!Array.isArray(risks)) risks = [];
    
    let regulations = t(`medicamentosPage.medications.${med.id}.regulations`);
    if (!Array.isArray(regulations)) regulations = [];

    return {
      ...med,
      name,
      description,
      risks,
      regulations,
    };
  });

  return (
    <SectionContainer>
      <PageHeader
        title={t('medicamentosPage.page.title')}
        subtitle={t('medicamentosPage.page.subtitle')}
      />

      <div className="grid md:grid-cols-2 gap-8">
        {translatedMedications.map((med, index) => (
          <AnimatedScrollWrapper key={med.id} delay={index * 0.1}>
            <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
                  <Image
                    src={med.imageSrc}
                    alt={t('medicamentosPage.medicationCard.imageAlt', { medicationName: med.name })}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={med.aiHint}
                  />
                </div>
                <CardTitle className="text-2xl">{med.name}</CardTitle>
                <CardDescription>{med.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <h3 className="font-semibold text-lg mb-2 mt-4 text-destructive flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" /> {t('medicamentosPage.medicationCard.risksTitle')}
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {med.risks.map((risk: string) => (
                    <li key={risk}>{risk}</li>
                  ))}
                </ul>
                <h3 className="font-semibold text-lg mb-2 mt-6 text-green-600 dark:text-green-400 flex items-center">
                  <ShieldCheck className="w-5 h-5 mr-2" /> {t('medicamentosPage.medicationCard.regulationsTitle')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {med.regulations.map((reg: string) => (
                    <Badge key={reg} variant={reg.toLowerCase().includes(t('keywords.banned').toLowerCase()) || reg.toLowerCase().includes(t('keywords.restricted').toLowerCase()) ? "destructive" : "secondary"}>
                      {reg}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground italic flex items-start">
                  <Info size={16} className="mr-2 mt-0.5 shrink-0" />
                  {t('medicamentosPage.medicationCard.footerNote')}
                </p>
              </CardFooter>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg" delay={medicationsBaseData.length * 0.1}>
        <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center">
          <Info className="w-6 h-6 mr-3 text-primary" /> {t('medicamentosPage.importantConsiderations.title')}
        </h2>
        <p className="text-muted-foreground mb-2">
          {t('medicamentosPage.importantConsiderations.paragraph1')}
        </p>
        <p className="text-muted-foreground mb-2">
          {t('medicamentosPage.importantConsiderations.paragraph2')}
        </p>
        <p className="text-muted-foreground">
          {t('medicamentosPage.importantConsiderations.paragraph3')}
        </p>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
