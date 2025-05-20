
"use client";

import React, { useState, useTransition, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { summarizeArticle, type SummarizeArticleInput } from '@/ai/flows/summarize-article';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ExternalLink, Sparkles, FileText, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';

interface Article {
  id: string;
  title: string;
  source: string;
  year: number;
  link: string;
  content: string;
  aiHint?: string;
}

interface ArticleSummaryCardProps {
  article: Article;
}

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  // console.warn(`[ArticleSummaryCard] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};


export function ArticleSummaryCard({ article }: ArticleSummaryCardProps) {
  const { t, language } = useLanguage();
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    // If a summary exists and the language changes, re-summarize
    if (summary && language) {
      setIsLoading(true);
      setError(null);
      startTransition(async () => {
        try {
          const input: SummarizeArticleInput = {
            articleContent: article.content,
            language: language,
          };
          const result = await summarizeArticle(input);
          setSummary(result.summary);
           toast({
            title: t('dadosReais.articleCard.toastSummaryGeneratedTitle'),
            description: t('dadosReais.articleCard.toastSummaryUpdatedDescription'),
          });
        } catch (e) {
          console.error("Error re-summarizing article:", e);
          setError(t('dadosReais.articleCard.summaryError'));
          setSummary(null); // Clear previous summary on error
           toast({
            title: t('dadosReais.articleCard.toastSummaryErrorTitle'),
            description: t('dadosReais.articleCard.toastSummaryErrorDescription'),
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      });
    } else if (language && error && !summary) { // If language changes and there was an error but no summary, clear error
      setError(null);
    }
  }, [language, article.content]); // Removed summary and toast from dependencies to avoid loops, t can also cause loops if not stable

  const handleSummarize = () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);
    startTransition(async () => {
      try {
        const input: SummarizeArticleInput = {
          articleContent: article.content,
          language: language
        };
        const result = await summarizeArticle(input);
        setSummary(result.summary);
        toast({
          title: t('dadosReais.articleCard.toastSummaryGeneratedTitle'),
          description: t('dadosReais.articleCard.toastSummaryGeneratedDescription'),
        });
      } catch (e) {
        console.error("Error summarizing article:", e);
        setError(t('dadosReais.articleCard.summaryError'));
        toast({
          title: t('dadosReais.articleCard.toastSummaryErrorTitle'),
          description: t('dadosReais.articleCard.toastSummaryErrorDescription'),
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    });
  };

  return (
    <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md bg-card">
      <CardHeader className="p-6">
        <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden bg-muted">
          <Image
            src={`https://placehold.co/600x400.png?text=${article.title.substring(0,20)}...`}
            alt={t('dadosReais.articleCard.imageAlt', { title: article.title })}
            fill
            objectFit="cover"
            className="group-hover-scale-102 transition-transform"
            data-ai-hint={article.aiHint || "data document"}
          />
        </div>
        <Link href={article.link} target="_blank" rel="noopener noreferrer" className="hover:underline group">
          <CardTitle className="text-xl font-bold flex items-center group-hover:text-primary transition-colors">
             <FileText size={20} className="mr-2 text-primary shrink-0" /> {article.title.replace(/_/g, ' ')} <ExternalLink size={16} className="ml-2 text-muted-foreground group-hover:text-primary transition-colors" />
          </CardTitle>
        </Link>
        <CardDescription className="mt-1">
          {t('dadosReais.articleCard.sourcePrefix')} <strong className="font-medium text-foreground/90">{article.source}</strong> ({article.year})
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        {(isLoading || isPending) && !summary && (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">{t('dadosReais.articleCard.loadingSummary')}</p>
          </div>
        )}
        {summary && !(isLoading || isPending) && (
          <div className="mt-4 p-4 bg-secondary dark:bg-muted/50 rounded-md shadow">
            <h4 className="font-semibold text-md mb-1 text-primary flex items-center">
              <Sparkles size={18} className="mr-2" /> <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.summaryAITitle', t)}} />
            </h4>
            <p className="text-sm text-foreground leading-relaxed">{summary}</p>
          </div>
        )}
         {(isLoading || isPending) && summary && (
          <div className="mt-4 p-4 bg-secondary dark:bg-muted/50 rounded-md opacity-70 shadow">
            <h4 className="font-semibold text-md mb-1 text-primary flex items-center">
              <Sparkles size={18} className="mr-2" />
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.summaryAITitle', t)}} />
               ({t('dadosReais.articleCard.updatingSummary')})
            </h4>
            <p className="text-sm text-foreground leading-relaxed">{summary}</p>
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-destructive/10 text-destructive rounded-md flex items-center gap-2">
            <AlertTriangle size={18} className="shrink-0" /> <p className="text-sm">{error}</p>
          </div>
        )}
        {!summary && !error && !(isLoading || isPending) && (
           <p className="text-sm text-muted-foreground mt-2 italic">
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.summaryPlaceholder', t)}} />
          </p>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-3 p-6">
        <Button
          onClick={handleSummarize}
          disabled={isLoading || isPending}
          className="w-full hover-scale-103"
        >
          {(isLoading || isPending) ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {summary && !isLoading ? t('dadosReais.articleCard.buttonGenerateNewSummary') : t('dadosReais.articleCard.buttonSummarizeAI')}
        </Button>
        <Button asChild variant="outline" className="w-full hover-scale-103">
          <Link href={article.link} target="_blank" rel="noopener noreferrer" >
            {t('dadosReais.articleCard.buttonReadFull')} <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
