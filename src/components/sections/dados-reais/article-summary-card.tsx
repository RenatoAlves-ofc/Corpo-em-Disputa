
"use client";

import React, { useState, useTransition, useEffect } from 'react';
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
  titleKey: string;
  sourceKey: string;
  year: number;
  link: string;
  content: string;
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
    if (summary && language) { // Only re-summarize if a summary already exists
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
            title: getFormattedHtml('dadosReais.articleCard.toastSummaryGeneratedTitle', t),
            description: getFormattedHtml('dadosReais.articleCard.toastSummaryUpdatedDescription', t),
          });
        } catch (e) {
          console.error("Error re-summarizing article:", e);
          setError(t('dadosReais.articleCard.summaryError')); 
          setSummary(null); // Clear summary on error during re-summarization
           toast({
            title: getFormattedHtml('dadosReais.articleCard.toastSummaryErrorTitle', t),
            description: getFormattedHtml('dadosReais.articleCard.toastSummaryErrorDescription', t),
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      });
    } else if (!summary && language && !isLoading) { // If no summary and language changes, reset error.
        setError(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]); // Only re-run if language changes. article.content is stable.

  // Effect to clear summary when language changes, if user hasn't clicked summarize yet.
  useEffect(() => {
    setSummary(null);
    setError(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);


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
        console.log("AI Summary for", article.titleKey, ":", result.summary); 
        setSummary(result.summary);
        toast({
          title: getFormattedHtml('dadosReais.articleCard.toastSummaryGeneratedTitle', t),
          description: getFormattedHtml('dadosReais.articleCard.toastSummaryGeneratedDescription', t),
        });
      } catch (e) {
        console.error("Error summarizing article:", e);
        setError(t('dadosReais.articleCard.summaryError'));
        toast({
          title: getFormattedHtml('dadosReais.articleCard.toastSummaryErrorTitle', t),
          description: getFormattedHtml('dadosReais.articleCard.toastSummaryErrorDescription', t),
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    });
  };
  
  const translatedTitle = getFormattedHtml(article.titleKey, t);
  const translatedSource = getFormattedHtml(article.sourceKey, t);


  return (
    <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 group-hover-scale-102 shadow-md bg-card">
      <CardHeader className="p-6">
        <Link href={article.link} target="_blank" rel="noopener noreferrer" className="hover:underline group">
          <CardTitle className="text-xl font-bold flex items-center group-hover:text-primary transition-colors">
             <FileText size={20} className="mr-2 text-primary shrink-0" /> <span dangerouslySetInnerHTML={{ __html: translatedTitle }} /> <ExternalLink size={16} className="ml-2 text-muted-foreground group-hover:text-primary transition-colors" />
          </CardTitle>
        </Link>
        <CardDescription className="mt-1">
          <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.sourcePrefix', t) }}/> <strong className="font-medium text-foreground/90"><span dangerouslySetInnerHTML={{ __html: translatedSource }}/></strong> ({article.year})
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        {(isLoading || isPending) && !summary && (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.loadingSummary', t) }} />
            </p>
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
         {(isLoading || isPending) && summary && ( // Show existing summary with updating text if re-summarizing
          <div className="mt-4 p-4 bg-secondary dark:bg-muted/50 rounded-md opacity-70 shadow">
            <h4 className="font-semibold text-md mb-1 text-primary flex items-center">
              <Sparkles size={18} className="mr-2" />
              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.summaryAITitle', t)}} />
               (<span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.updatingSummary', t)}} />)
            </h4>
            <p className="text-sm text-foreground leading-relaxed">{summary}</p>
          </div>
        )}
        {error && ( 
          <div className="mt-4 p-3 bg-destructive/10 text-destructive rounded-md flex items-center gap-2">
            <AlertTriangle size={18} className="shrink-0" /> <p className="text-sm">{t(error)}</p>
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
          <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(summary && !isLoading ? 'dadosReais.articleCard.buttonGenerateNewSummary' : 'dadosReais.articleCard.buttonSummarizeAI', t) }} />
        </Button>
        <Button asChild variant="outline" className="w-full hover-scale-103">
          <Link href={article.link} target="_blank" rel="noopener noreferrer" >
            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('dadosReais.articleCard.buttonReadFull', t) }} /> <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
