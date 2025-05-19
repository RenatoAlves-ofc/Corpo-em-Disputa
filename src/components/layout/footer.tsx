
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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
import { Share2, BookText, QrCode, Link as LinkIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context"; // Added

export default function Footer() {
  const { t, language } = useLanguage(); // Added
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
        title: "Link Copiado!", // TODO: Translate
        description: "O link da página foi copiado para a sua área de transferência.", // TODO: Translate
      });
    } catch (error) {
      console.error("Erro ao copiar link:", error);
      toast({
        title: "Erro ao Copiar", // TODO: Translate
        description: "Não foi possível copiar o link.", // TODO: Translate
        variant: "destructive",
      });
    }
  };

  const handlePrimaryShareAction = async () => {
    if (!currentUrl) return;

    const shareData = {
      title: isClient ? document.title : t('pageTitle'),
      text: t('pageDescription'), // Using generic page description for now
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
            title: "Compartilhamento Cancelado", // TODO: Translate
            description: "A ação de compartilhar foi cancelada.", // TODO: Translate
            variant: "default"
          });
        } else if (err.name === 'NotAllowedError') {
          console.warn("Permissão para Web Share API negada. Recorrendo à cópia do link.", err);
          toast({
            title: "Compartilhamento Indisponível", // TODO: Translate
            description: "Não foi possível usar o compartilhamento nativo. O link da página foi copiado.", // TODO: Translate
            variant: "default", 
          });
          await handleCopyLink(); 
        } else {
          console.error("Erro inesperado ao usar Web Share API. Recorrendo à cópia do link.", err);
          toast({
            title: "Erro ao Compartilhar", // TODO: Translate
            description: "Ocorreu um erro ao tentar compartilhar. O link da página foi copiado como alternativa.", // TODO: Translate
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
      <div className="container mx-auto text-sm text-muted-foreground grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-center">
        <div className="text-center md:text-left space-y-1">
          <Link href="/referencias" className="inline-flex items-center text-primary hover:underline hover-scale-103 transition-transform">
            <BookText size={14} className="mr-1.5" />
            {t('footer.sourcesLink')}
          </Link>
        </div>

        <div className="text-center space-y-1">
          <p>{t('footer.copyright', { year: currentYear.toString() })}</p>
          <p className="text-xs">{t('footer.lastUpdated', { year: currentYear.toString() })}</p>
          <p className="text-xs">{t('footer.policy')}</p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          {isClient && (
            <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="hover-scale-103 w-full md:w-auto">
                  <Share2 className="mr-2 h-4 w-4" />
                  Compartilhar {/* TODO: Translate */}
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
                    Compartilhar Link {/* TODO: Translate */}
                  </Button>

                  <Popover open={isQrCodePopoverOpen} onOpenChange={setIsQrCodePopoverOpen}>
                    <PopoverTrigger asChild>
                       <Button variant="ghost" size="sm" className="justify-start px-2 py-1.5 w-full">
                        <QrCode className="mr-2 h-4 w-4" />
                        Gerar QR Code {/* TODO: Translate */}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-3" align="end" side="left" sideOffset={5}>
                       <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-muted-foreground">Escaneie ou clique para ampliar.</p> {/* TODO: Translate */}
                        {currentUrl ? (
                          <button 
                            onClick={() => { setIsQrDialogOpen(true); setIsQrCodePopoverOpen(false); setIsSharePopoverOpen(false); }} 
                            className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring rounded-md overflow-hidden"
                            aria-label="Ampliar QR Code da página" // TODO: Translate
                          >
                            <Image
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}&format=png`}
                              alt={`QR Code para ${currentUrl} (clique para ampliar)`} // TODO: Translate (dynamic part)
                              width={150}
                              height={150}
                              data-ai-hint="qr code"
                              className="rounded-md"
                            />
                          </button>
                        ) : (
                          <p className="text-sm p-4">Gerando QR Code...</p> // TODO: Translate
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
              <DialogTitle className="text-center">QR Code da Página</DialogTitle> {/* TODO: Translate */}
              <DialogDescription className="text-center">
                Escaneie para abrir em outro dispositivo. {/* TODO: Translate */}
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center py-2">
                <Image
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&format=png`}
                  alt={`QR Code ampliado para ${currentUrl}`} // TODO: Translate (dynamic part)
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
