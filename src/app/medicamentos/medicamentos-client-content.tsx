
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ShieldCheck, Info, Loader2 } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { generateImage, type GenerateImageInput } from "@/ai/flows/generate-image-flow";
import { useToast } from "@/hooks/use-toast"; // Added useToast

interface MedicationDisplayData {
  id: string;
  name: string;
  description: string;
  risks: string[];
  regulations: string[];
  originalImageSrc: string; 
  aiHint: string;
  generatedImageSrc?: string | null; 
  isGeneratingImage?: boolean;
}

const medicationsBaseDetails = [
  { id: "semaglutida", aiHint: "modern medicine vial", placeholderImage: "https://placehold.co/600x400.png" },
  { id: "liraglutida", aiHint: "sleek injection pen", placeholderImage: "https://placehold.co/600x400.png" },
  { id: "sibutramina", aiHint: "pharmaceutical pills bottle", placeholderImage: "https://placehold.co/600x400.png" },
  { id: "anfetaminas", aiHint: "assorted medical capsules", placeholderImage: "https://placehold.co/600x400.png" },
];

export default function MedicamentosClientContent() {
  const { t, language } = useLanguage();
  const { toast } = useToast(); // Initialized useToast
  const [medicationData, setMedicationData] = useState<MedicationDisplayData[]>([]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const initialData = medicationsBaseDetails.map(medBase => {
      const name = t(`medicamentosPage.medications.${medBase.id}.name`);
      const description = t(`medicamentosPage.medications.${medBase.id}.description`);
      let risks = t(`medicamentosPage.medications.${medBase.id}.risks`);
      if (!Array.isArray(risks)) risks = [];
      let regulations = t(`medicamentosPage.medications.${medBase.id}.regulations`);
      if (!Array.isArray(regulations)) regulations = [];

      return {
        id: medBase.id,
        name,
        description,
        risks,
        regulations,
        originalImageSrc: medBase.placeholderImage,
        aiHint: medBase.aiHint,
        generatedImageSrc: undefined, 
        isGeneratingImage: false,
      };
    });
    setMedicationData(initialData);
  }, [t, language]);


  const fetchAndSetImage = async (medId: string, medName: string, hint: string) => {
    setMedicationData(prev => prev.map(m => m.id === medId ? { ...m, isGeneratingImage: true, generatedImageSrc: null } : m));
    try {
      const input: GenerateImageInput = { prompt: hint };
      const result = await generateImage(input);
      setMedicationData(prev => prev.map(m => m.id === medId ? { ...m, generatedImageSrc: result.imageDataUri, isGeneratingImage: false } : m));
      console.log(`Generated image data URI for '${medName}':`, result.imageDataUri);
      toast({
        title: t('medicamentosPage.toast.imageGeneratedTitle'),
        description: t('medicamentosPage.toast.imageGeneratedDescription', { medicationName: medName }),
      });
    } catch (error) {
      console.error(`Failed to generate image for ${medName}:`, error);
      setMedicationData(prev => prev.map(m => m.id === medId ? { ...m, generatedImageSrc: undefined, isGeneratingImage: false } : m)); 
      toast({
        title: t('medicamentosPage.toast.imageErrorTitle'),
        description: t('medicamentosPage.toast.imageErrorDescription', { medicationName: medName }),
        variant: "destructive",
      });
    }
  };
  
  useEffect(() => {
    medicationData.forEach(med => {
      if (med.generatedImageSrc === undefined && !med.isGeneratingImage && med.aiHint && med.name) { 
        fetchAndSetImage(med.id, med.name, med.aiHint);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [medicationData]);


  return (
    <SectionContainer>
      <PageHeader
        title={t('medicamentosPage.page.title')}
        subtitle={t('medicamentosPage.page.subtitle')}
      />

      <div className="grid md:grid-cols-2 gap-8">
        {medicationData.map((med, index) => (
          <AnimatedScrollWrapper key={med.id} delay={index * 0.1}>
            <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden bg-muted">
                  {med.isGeneratingImage || med.generatedImageSrc === null ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                      <Loader2 className="w-8 h-8 animate-spin mb-2" />
                      <p className="text-xs">{t('medicamentosPage.medicationCard.generatingImage')}</p>
                    </div>
                  ) : null}
                  <Image
                    src={med.generatedImageSrc || med.originalImageSrc}
                    alt={t('medicamentosPage.medicationCard.imageAlt', { medicationName: med.name })}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={med.aiHint}
                    className={(med.isGeneratingImage || med.generatedImageSrc === null) ? 'opacity-30' : 'opacity-100'}
                    unoptimized={!!med.generatedImageSrc} 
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
                    <Badge key={reg} variant={reg.toLowerCase().includes(t('keywords.banned', {defaultValue: "banido"}).toLowerCase()) || reg.toLowerCase().includes(t('keywords.restricted', {defaultValue: "restrito"}).toLowerCase()) ? "destructive" : "secondary"}>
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
      
      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg" delay={medicationData.length * 0.1}>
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
         <button 
          onClick={() => {
            setMedicationData(prev => prev.map(m => ({...m, generatedImageSrc: undefined, isGeneratingImage: false})))
          }}
          className="mt-4 text-xs text-primary underline opacity-50 hover:opacity-100"
          aria-label={t('medicamentosPage.regenerateImagesTestButtonLabel')}
        >
           {t('medicamentosPage.regenerateImagesTestButton')}
        </button>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
