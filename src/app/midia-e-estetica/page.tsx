
"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote, Users, TrendingUp, AlertTriangle } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import { useLanguage } from "@/contexts/language-context";

interface TopicConfig {
  id: string;
  icon: JSX.Element;
  imageSrc: string;
  aiHint: string;
}

const topicConfigs: TopicConfig[] = [
  {
    id: "instagram",
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "social media feed"
  },
  {
    id: "disinformation",
    icon: <AlertTriangle className="w-8 h-8 text-destructive" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "warning sign"
  },
  {
    id: "mentalHealth",
    icon: <Users className="w-8 h-8 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "person sad"
  },
  {
    id: "fatphobia",
    icon: <Quote className="w-8 h-8 text-primary" />,
    imageSrc: "https://placehold.co/600x400.png",
    aiHint: "scales justice"
  }
];

export default function MidiaEsteticaPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('midiaEsteticaPage.page.title') + " | " + t('siteName');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('midiaEsteticaPage.page.subtitle'));
    }
    document.documentElement.lang = language;
  }, [t, language]);

  const translatedTopics = topicConfigs.map(topic => ({
    ...topic,
    title: t(`midiaEsteticaPage.topics.${topic.id}.title`),
    content: t(`midiaEsteticaPage.topics.${topic.id}.content`),
  }));

  return (
    <SectionContainer>
      <PageHeader
        title={t('midiaEsteticaPage.page.title')}
        subtitle={t('midiaEsteticaPage.page.subtitle')}
      />

      <div className="space-y-12">
        {translatedTopics.map((topic, index) => (
          <AnimatedScrollWrapper key={topic.id} delay={index * 0.15}>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102">
              <div className="md:flex">
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <Image
                    src={topic.imageSrc}
                    alt={t('midiaEsteticaPage.page.title')} // Generic alt, can be improved if specific alt text is translated per topic
                    width={600}
                    height={400}
                    className="object-cover w-full h-64 md:h-full"
                    data-ai-hint={topic.aiHint}
                  />
                </div>
                <div className={`md:w-1/2 p-6 md:p-8 flex flex-col justify-center ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="mb-4">{topic.icon}</div>
                  <h2 className="text-2xl font-semibold mb-3 text-foreground">{topic.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{topic.content}</p>
                </div>
              </div>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg" delay={topicConfigs.length * 0.15}>
        <CardHeader>
          <CardTitle className="text-2xl text-center">{t('midiaEsteticaPage.reflection.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto">
            {t('midiaEsteticaPage.reflection.paragraph')}
          </p>
          <div className="mt-6 text-center">
            <span className="italic text-primary">{t('midiaEsteticaPage.reflection.quote')}</span>
          </div>
        </CardContent>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}

    