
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

export function ArticleSummaryCard({ article }: ArticleSummaryCardProps) {
  const { t, language } = useLanguage();
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  // Effect to re-summarize when language changes if a summary already existed,
  // or clear error if there was an error.
  useEffect(() => {
    if (summary) { // If a summary was previously generated
      setIsLoading(true);
      setError(null);
      startTransition(async () => {
        try {
          const input: SummarizeArticleInput = {
            articleContent: article.content,
            language: language, // Use the new language
          };
          console.log(`ArticleSummaryCard: Re-summarizing for new language: ${language} for article "${article.title}"`);
          const result = await summarizeArticle(input);
          setSummary(result.summary);
          // Optional: Toast to inform user summary was updated.
          // toast({
          //   title: t('dadosReais.articleCard.toastSummaryUpdatedTitle'),
          //   description: t('dadosReais.articleCard.toastSummaryUpdatedDescription', { lang: t(`lang.${language}`) }),
          // });
        } catch (e) {
          console.error("Error re-summarizing article:", e);
          setError(t('dadosReais.articleCard.summaryError'));
          setSummary(null); // Clear summary if re-summarization fails
        } finally {
          setIsLoading(false);
        }
      });
    } else if (error) {
      // If there was no summary but an error, clear the error on language change
      // to allow a fresh attempt in the new language if the user clicks summarize.
      setError(null);
    }
    // This effect should primarily react to language changes.
    // article.content is part of the input for summarization.
    // t is for translations of error messages.
    // summary (the state variable) should NOT be a direct dependency if we are setting it inside,
    // as it would cause a loop. The logic `if (summary)` checks its current value.
  }, [language, article.content, t, startTransition]); // summary was intentionally removed from deps here

  const handleSummarize = () => {
    setIsLoading(true);
    setError(null);
    setSummary(null); // Clear previous summary before fetching a new one
    startTransition(async () => {
      try {
        const input: SummarizeArticleInput = {
          articleContent: article.content,
          language: language
        };
        console.log(`AI Summary for article "${article.title}" (lang: ${language}):`, article.content.substring(0,50) + "...");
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
    <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
      <CardHeader>
        <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
          <Image
            src={`https://placehold.co/600x400.png?text=${article.title.substring(0,20)}`}
            alt={t('dadosReais.articleCard.imageAlt', { title: article.title })}
            layout="fill"
            objectFit="cover"
            data-ai-hint={article.aiHint || "data document"}
          />
        </div>
        <Link href={article.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
          <CardTitle className="text-xl flex items-center">
             <FileText size={20} className="mr-2 text-primary shrink-0" /> {article.title.replace(/_/g, ' ')} <ExternalLink size={16} className="ml-2 text-muted-foreground" />
          </CardTitle>
        </Link>
        <CardDescription>
          {t('dadosReais.articleCard.sourcePrefix')} {article.source} ({article.year})
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {(isLoading || isPending) && !summary && ( // Show loader if loading and no summary yet from current op
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">{t('dadosReais.articleCard.loadingSummary')}</p>
          </div>
        )}
        {summary && !(isLoading || isPending) && ( // Show summary if not loading
          <div className="mt-4 p-3 bg-secondary dark:bg-muted/50 rounded-md">
            <h4 className="font-semibold text-sm mb-1 text-primary flex items-center">
              <Sparkles size={16} className="mr-2" /> {t('dadosReais.articleCard.summaryAITitle')}
            </h4>
            <p className="text-sm text-foreground">{summary}</p>
          </div>
        )}
         {(isLoading || isPending) && summary && ( // If loading a new summary but an old one exists, show it slightly muted
          <div className="mt-4 p-3 bg-secondary dark:bg-muted/50 rounded-md opacity-70">
            <h4 className="font-semibold text-sm mb-1 text-primary flex items-center">
              <Sparkles size={16} className="mr-2" /> {t('dadosReais.articleCard.summaryAITitle')} ({t('dadosReais.articleCard.updatingSummary')})
            </h4>
            <p className="text-sm text-foreground">{summary}</p>
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-destructive/10 text-destructive rounded-md">
            <p className="text-sm flex items-center"><AlertTriangle size={16} className="mr-2" /> {error}</p>
          </div>
        )}
        {!summary && !error && !(isLoading || isPending) && (
           <p className="text-sm text-muted-foreground mt-2">
            {t('dadosReais.articleCard.summaryPlaceholder')}
          </p>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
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
        <Link href={article.link} target="_blank" rel="noopener noreferrer" className="w-full">
         <Button variant="outline" className="w-full hover-scale-103">
            {t('dadosReais.articleCard.buttonReadFull')} <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
