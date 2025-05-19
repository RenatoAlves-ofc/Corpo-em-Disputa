
"use client";

import Image from "next/image";
import { useEffect } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote, Users, TrendingUp, AlertTriangle, Camera, MonitorPlay, MessageCircleQuestion } from "lucide-react"; // Added more icons
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils"; // Added import

interface TopicConfig {
  id: string;
  icon: JSX.Element;
  imageSrc: string;
  aiHint: string;
  bgColorClass?: string;
}

const topicConfigs: TopicConfig[] = [
  {
    id: "celebrityInfluence", // Updated ID
    icon: <Users className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "celebrity red carpet",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    id: "filtersAndAI", // Updated ID
    icon: <Camera className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "social media filter",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  {
    id: "digitalPressure", // Updated ID
    icon: <TrendingUp className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "person stressed phone",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
   { // Added a 4th topic for better grid balance if needed, can be removed
    id: "mediaLiteracy",
    icon: <MessageCircleQuestion className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "critical thinking media",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  }
];

export default function MidiaEsteticaClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const translatedTopics = topicConfigs.map(topic => ({
    ...topic,
    title: t(`midiaEsteticaPage.topics.${topic.id}.title`),
    content: t(`midiaEsteticaPage.topics.${topic.id}.content`), // This will be the HTML string
  }));

  return (
    <SectionContainer>
      <PageHeader
        title={<><MonitorPlay className="inline-block h-10 w-10 mr-3 text-primary" /> {t('midiaEsteticaPage.page.title')} 📺</>}
        subtitle={t('midiaEsteticaPage.page.subtitle')}
      />

      <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-2 md:gap-8 lg:gap-12">
        {translatedTopics.map((topic, index) => (
          <AnimatedScrollWrapper key={topic.id} delay={index * 0.15}>
            <Card className={cn(
              "overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md h-full flex flex-col",
              topic.bgColorClass || 'bg-card'
              )}>
              <div className="relative w-full h-56 md:h-64">
                <Image
                  src={topic.imageSrc}
                  alt={topic.title} 
                  fill
                  objectFit="cover"
                  className="group-hover-scale-102 transition-transform"
                  data-ai-hint={topic.aiHint}
                />
              </div>
              <CardHeader className="p-6">
                <div className="mb-3">{React.cloneElement(topic.icon, {className: "w-10 h-10 text-primary"})}</div>
                <CardTitle className="text-2xl font-bold">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow">
                <p 
                  className="text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: topic.content.replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }} 
                />
              </CardContent>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg shadow-md" delay={topicConfigs.length * 0.15}>
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-2xl text-center font-bold flex items-center justify-center">
            <Quote className="w-7 h-7 mr-3 text-primary transform -scale-x-100" /> 
            {t('midiaEsteticaPage.reflection.title')}
            <Quote className="w-7 h-7 ml-3 text-primary" /> 
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <blockquote 
             className="text-center max-w-3xl mx-auto text-lg"
             dangerouslySetInnerHTML={{ __html: t('midiaEsteticaPage.reflection.paragraph').replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>').replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>') }}
           />
          <div className="mt-6 text-center">
            <span className="italic text-primary font-medium">{t('midiaEsteticaPage.reflection.quote')}</span>
          </div>
        </CardContent>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
