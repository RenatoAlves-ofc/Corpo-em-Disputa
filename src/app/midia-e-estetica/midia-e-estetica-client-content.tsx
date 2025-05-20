
"use client";

import Image from "next/image";
import { useEffect } from "react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote, Users, TrendingUp, Camera, MonitorPlay, MessageCircleQuestion } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";
import { cn } from "@/lib/utils";
import React from "react";

interface TopicConfig {
  id: string;
  icon: JSX.Element;
  imageSrc: string;
  aiHint: string;
  bgColorClass?: string;
}

const topicConfigs: TopicConfig[] = [
  {
    id: "celebrityInfluence",
    icon: <Users className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "celebrity red carpet",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
  {
    id: "filtersAndAI",
    icon: <Camera className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "social media filter",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  },
  {
    id: "digitalPressure",
    icon: <TrendingUp className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "person stressed phone",
    bgColorClass: "bg-block-pink dark:bg-block-pink"
  },
   {
    id: "mediaLiteracy",
    icon: <MessageCircleQuestion className="w-10 h-10 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "critical thinking media",
    bgColorClass: "bg-block-blue dark:bg-block-blue"
  }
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
  console.warn(`[MidiaEsteticaClientContent] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};

export default function MidiaEsteticaClientContent() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const translatedTopics = topicConfigs.map(topic => ({
    ...topic,
    titleKey: `midiaEsteticaPage.topics.${topic.id}.title`,
    contentKey: `midiaEsteticaPage.topics.${topic.id}.content`,
  }));

  return (
    <SectionContainer>
      <PageHeader
        title={<><MonitorPlay className="inline-block h-10 w-10 mr-3 text-primary" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('midiaEsteticaPage.page.title', t) }} /> 📺</>}
        subtitle={<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('midiaEsteticaPage.page.subtitle', t) }} />}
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
                  alt={t(topic.titleKey)}
                  fill
                  objectFit="cover"
                  className="group-hover-scale-102 transition-transform"
                  data-ai-hint={topic.aiHint}
                />
              </div>
              <CardHeader className="p-6">
                <div className="mb-3">{React.cloneElement(topic.icon, {className: "w-10 h-10 text-primary"})}</div>
                <CardTitle className="text-2xl font-bold">
                  <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(topic.titleKey, t) }} />
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow">
                <p
                  className="text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: getFormattedHtml(topic.contentKey, t) }}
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
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('midiaEsteticaPage.reflection.title', t) }} />
            <Quote className="w-7 h-7 ml-3 text-primary" />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <blockquote
             className="text-center max-w-3xl mx-auto text-lg leading-relaxed"
             dangerouslySetInnerHTML={{ __html: getFormattedHtml('midiaEsteticaPage.reflection.paragraph', t) }}
           />
          <div className="mt-6 text-center">
            <span className="italic text-primary font-medium"
              dangerouslySetInnerHTML={{ __html: getFormattedHtml('midiaEsteticaPage.reflection.quote', t) }}
            />
          </div>
        </CardContent>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
