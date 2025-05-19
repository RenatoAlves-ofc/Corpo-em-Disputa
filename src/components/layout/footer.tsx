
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
import { Share2, BookText, QrCode, Link as LinkIcon, Shield, Mail, FileText as FileTextIcon } from "lucide-react"; // Added icons
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";
import { DelayedLink } from "@/components/shared/delayed-link";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const { toast } = useToast();
  const [currentUrl, setCurrentUrl] = useState('');
  
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false);
  const [isQrCodePopoverOpen, setIsQrCodePopoverOpen] = useState(false); 
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);
  
  const handleCopyLink = async () => {
    if (!currentUrl) return;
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
    if (!currentUrl) return;

    const shareData = {
      title: isClient ? document.title : t('siteTitle'), 
      text: t('footer.shareTextPlaceholder', { title: isClient ? document.title : t('siteTitle') }), 
      url: currentUrl,
    };

    if (isClient && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        const err = error as Error;
        if (err.name === 'AbortError') {
          console.log("Ação de compartilhar cancelada pelo usuário.");
          toast({
            title: t('footer.toast.shareCancelledTitle'),
            description: t('footer.toast.shareCancelledDescription'),
            variant: "default"
          });
        } else if (err.name === 'NotAllowedError') {
          console.warn("Permissão para Web Share API negada. Recorrendo à cópia do link.", err);
          toast({
            title: t('footer.toast.shareUnavailableTitle'),
            description: t('footer.toast.shareUnavailableDescription'),
            variant: "default", 
          });
          await handleCopyLink(); 
        } else {
          console.error("Erro inesperado ao usar Web Share API. Recorrendo à cópia do link.", err);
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

  return (
    <footer className="border-t py-8 bg-background">
      <div className="container mx-auto text-sm text-muted-foreground grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-start md:items-center">
        
        <div className="text-center md:text-left space-y-2">
          <DelayedLink href="/referencias" className="inline-flex items-center text-primary hover:underline hover-scale-103 transition-transform">
            <BookText size={14} className="mr-1.5" />
            {t('footer.sourcesLink')}
          </DelayedLink>
          <div className="flex items-center justify-center md:justify-start">
            <Shield size={14} className="mr-1.5 text-muted-foreground" />
            <DelayedLink href="/politica-de-uso" className="text-muted-foreground hover:text-primary hover:underline"> {/* Placeholder link */}
                {t('footer.policyLink')}
            </DelayedLink>
          </div>
        </div>

        <div className="text-center space-y-1">
          <p>&copy; {currentYear} <span className="font-semibold text-foreground">{t('siteTitle')}</span>. {t('footer.allRightsReserved')}</p>
          <p className="text-xs">{t('footer.lastUpdated', { year: "2025" })}</p> {/* As per prompt */}
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
           <div className="flex items-center">
            <Mail size={14} className="mr-1.5 text-muted-foreground" />
             <a href="mailto:contato@corpoemdisputa.com" className="text-muted-foreground hover:text-primary hover:underline"> {/* Placeholder email */}
                {t('footer.contactLink')}
             </a>
           </div>
          {isClient && (
            <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="hover-scale-103 w-full md:w-auto">
                  <Share2 className="mr-2 h-4 w-4" />
                  {t('footer.shareButton')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2" align="end" sideOffset={5}>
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
                    {t('footer.shareLinkButton')}
                  </Button>

                  <Popover open={isQrCodePopoverOpen} onOpenChange={setIsQrCodePopoverOpen}>
                    <PopoverTrigger asChild>
                       <Button variant="ghost" size="sm" className="justify-start px-2 py-1.5 w-full">
                        <QrCode className="mr-2 h-4 w-4" />
                        {t('footer.generateQRButton')}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-3" align="end" side="left" sideOffset={5}>
                       <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-muted-foreground">{t('footer.qrScanOrClick')}</p>
                        {currentUrl ? (
                          <button 
                            onClick={() => { setIsQrDialogOpen(true); setIsQrCodePopoverOpen(false); setIsSharePopoverOpen(false); }} 
                            className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring rounded-md overflow-hidden"
                            aria-label={t('footer.qrAltExpand')}
                          >
                            <Image
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}&format=png`}
                              alt={t('footer.qrAltForPage', { url: currentUrl })}
                              width={150}
                              height={150}
                              data-ai-hint="qr code"
                              className="rounded-md"
                            />
                          </button>
                        ) : (
                          <p className="text-sm p-4">{t('footer.qrGenerating')}</p>
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>

      {isClient && currentUrl && (
        <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
          <DialogContent className="sm:max-w-xs p-4" hideCloseButton={true}>
            <DialogHeader className="mb-2">
              <DialogTitle className="text-center">{t('footer.qrDialogTitle')}</DialogTitle>
              <DialogDescription className="text-center">
                {t('footer.qrDialogDescription')}
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center py-2">
                <Image
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&format=png`}
                  alt={t('footer.qrAltExpandedForPage', { url: currentUrl })}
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
