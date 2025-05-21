
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Share2, QrCode, Link as LinkIcon, BookText, FileText as FileTextIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";
import { DelayedLink } from "@/components/shared/delayed-link";
import { cn } from "@/lib/utils";

const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any, replacements?: Record<string, string>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[Footer] getFormattedHtml called with invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey, replacements);

  if (typeof rawText === 'string') {
    // Only apply markdown formatting if a translation was found (rawText is different from textKey)
    if (rawText !== textKey) { 
      return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    // If rawText is the same as textKey (translation failed), return it as is without markdown.
    return rawText;
  }
  // console.warn(`[Footer] Translation for key '${textKey}' was NOT a string. Received:`, rawText, `Type: ${typeof rawText}. Falling back to the key itself.`);
  return String(textKey); 
};


export default function Footer() {
  const { t, language, isLoadingTranslations } = useLanguage();
  const { toast } = useToast();
  const [currentUrl, setCurrentUrl] = useState('');
  const [currentYear, setCurrentYear] = useState<string | null>(null);
  const [siteTitle, setSiteTitle] = useState<string | null>(null);
  
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false);
  const [isQrCodePopoverOpen, setIsQrCodePopoverOpen] = useState(false); 
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setCurrentUrl(window.location.href);
    const year = new Date().getFullYear().toString();
    setCurrentYear(year);
  }, []);

  useEffect(() => {
    if (isClient && !isLoadingTranslations) {
        const translatedSiteTitle = t('siteTitle');
        if (translatedSiteTitle && translatedSiteTitle !== 'siteTitle') {
            setSiteTitle(translatedSiteTitle);
        } else {
            setSiteTitle("Corpo em Disputa"); 
        }
    } else { // Covers isLoadingTranslations or !isClient
        setSiteTitle(null); 
    }
  }, [isClient, t, language, isLoadingTranslations]);
  
  const handleCopyLink = async () => {
    if (!currentUrl) return; // No need to check isLoadingTranslations here, t() will fallback if needed
    try {
      await navigator.clipboard.writeText(currentUrl);
      toast({
        title: t('footer.toast.linkCopiedTitle'),
        description: t('footer.toast.linkCopiedDescription'),
      });
    } catch (error) {
      console.error("Erro ao copiar link:", error);
      toast({
        title: t('footer.toast.copyErrorTitle'),
        description: t('footer.toast.copyErrorDescription'),
        variant: "destructive",
      });
    }
  };

  const handlePrimaryShareAction = async () => {
    if (!currentUrl || !isClient) return;

    const shareData = {
      title: document.title, 
      text: t('footer.shareTextPlaceholder'), // t() will fallback if needed
      url: currentUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        const err = error as Error;
        if (err.name === 'AbortError') {
          toast({
            title: t('footer.toast.shareCancelledTitle'),
            description: t('footer.toast.shareCancelledDescription'),
            variant: "default"
          });
        } else if (err.name === 'NotAllowedError') {
          toast({
            title: t('footer.toast.shareUnavailableTitle'),
            description: t('footer.toast.shareUnavailableDescription'), 
            variant: "default", 
          });
          await handleCopyLink(); 
        } else {
          toast({
            title: t('footer.toast.shareErrorTitle'),
            description: t('footer.toast.shareErrorDescription'),
            variant: "destructive",
          });
          await handleCopyLink(); 
        }
      }
    } else {
      await handleCopyLink();
    }
  };
  
  const canRenderFooterText = isClient && !isLoadingTranslations && currentYear && siteTitle;

  return (
    <footer className="border-t py-8 bg-background text-muted-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start text-sm">
          
          {/* Left Column */}
          <div className="text-center md:text-left space-y-1">
             {canRenderFooterText ? (
              <>
                <p dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.copyrightLine1', t, { year: currentYear, siteName: siteTitle }) }} />
                <p dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.copyrightLine2', t) }} />
              </>
            ) : (
              <>
                <p>&nbsp;</p> 
                <p>&nbsp;</p>
              </>
            )}
          </div>

          {/* Center Column */}
          <div className="flex flex-col items-center space-y-2 md:items-center">
            {canRenderFooterText ? (
              <p dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.contentUpdated', t) }} />
            ) : (
              <p>&nbsp;</p>
            )}
            {isClient ? ( 
              <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="hover-scale-103">
                    <Share2 className="mr-2 h-4 w-4" />
                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.shareButton', t) }} />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-2" align="center" sideOffset={5}>
                  <div className="flex flex-col gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        handlePrimaryShareAction();
                        setIsSharePopoverOpen(false); 
                      }}
                      className="justify-start px-2 py-1.5"
                    >
                      <LinkIcon className="mr-2 h-4 w-4" />
                      <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.shareLinkButton', t) }} />
                    </Button>

                    <Popover open={isQrCodePopoverOpen} onOpenChange={setIsQrCodePopoverOpen}>
                      <PopoverTrigger asChild>
                         <Button variant="ghost" size="sm" className="justify-start px-2 py-1.5 w-full">
                          <QrCode className="mr-2 h-4 w-4" />
                          <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.generateQRButton', t) }} />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-3" align="center" side="left" sideOffset={5}>
                         <div className="flex flex-col items-center gap-2">
                          <p className="text-xs text-muted-foreground">
                            <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.qrScanOrClick', t) }} />
                          </p>
                          {currentUrl ? (
                            <button 
                              onClick={() => { setIsQrDialogOpen(true); setIsQrCodePopoverOpen(false); setIsSharePopoverOpen(false); }} 
                              className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring rounded-md overflow-hidden"
                              aria-label={getFormattedHtml('footer.qrAltExpand', t)}
                            >
                              <Image
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}&format=png`}
                                alt={getFormattedHtml('footer.qrAltForPage', t, { url: currentUrl })}
                                width={150}
                                height={150}
                                data-ai-hint="qr code"
                                className="rounded-md"
                              />
                            </button>
                          ) : (
                            <p className="text-sm p-4">
                              <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.qrGenerating', t) }} />
                            </p>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Button variant="outline" size="sm" className="hover-scale-103" disabled>
                <Share2 className="mr-2 h-4 w-4" />
                <span>...</span>
              </Button>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col items-center md:items-end space-y-2">
            {canRenderFooterText ? ( 
              <>
                <DelayedLink href="/referencias" className="inline-flex items-center text-primary hover:underline hover-scale-103 transition-transform">
                  <BookText size={14} className="mr-1.5" />
                  <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.sourcesLink', t) }} />
                </DelayedLink>
                <DelayedLink href="/politica-de-uso" className="inline-flex items-center text-muted-foreground hover:text-primary hover:underline hover-scale-103 transition-transform">
                  <FileTextIcon size={14} className="mr-1.5" />
                  <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.policyLink', t) }} />
                </DelayedLink>
              </>
            ) : (
             <>
                <span className="inline-flex items-center text-primary"><BookText size={14} className="mr-1.5" /> ...</span>
                <span className="inline-flex items-center text-muted-foreground "><FileTextIcon size={14} className="mr-1.5" /> ...</span>
             </>
            )}
          </div>
        </div>
      </div>

      {isClient && currentUrl && ( // No need to check isLoadingTranslations for QR dialog texts, t() will fallback
        <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
          <DialogContent className="sm:max-w-xs p-4" hideCloseButton={true}>
            <DialogHeader className="mb-2">
              <DialogTitle className="text-center">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.qrDialogTitle', t) }} />
              </DialogTitle>
              <DialogDescription className="text-center">
                <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('footer.qrDialogDescription', t) }} />
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center py-2">
                <Image
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&format=png`}
                  alt={getFormattedHtml('footer.qrAltExpandedForPage', t, { url: currentUrl })}
                  width={250}
                  height={250}
                  data-ai-hint="qr code"
                  className="rounded-lg shadow-md"
                />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </footer>
  );
}

