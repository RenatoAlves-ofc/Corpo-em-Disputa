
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

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { toast } = useToast();
  const [currentUrl, setCurrentUrl] = useState('');
  
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false);
  const [isQrCodePopoverOpen, setIsQrCodePopoverOpen] = useState(false); // For the nested QR popover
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
        title: "Link Copiado!",
        description: "O link da página foi copiado para a sua área de transferência.",
      });
    } catch (error) {
      console.error("Erro ao copiar link:", error);
      toast({
        title: "Erro ao Copiar",
        description: "Não foi possível copiar o link.",
        variant: "destructive",
      });
    }
  };

  const handlePrimaryShareAction = async () => {
    if (!currentUrl) return;

    const shareData = {
      title: isClient ? document.title : "Corpo em Disputa",
      text: "Confira este conteúdo interessante sobre o impacto dos medicamentos para emagrecer.",
      url: currentUrl,
    };

    if (isClient && navigator.share) {
      try {
        await navigator.share(shareData);
        // Optional: Toast for successful native share
        // toast({ title: "Conteúdo Compartilhado!", description: "Obrigado por compartilhar." });
      } catch (error) {
        const err = error as Error;
        if (err.name === 'AbortError') {
          // User cancelled the share dialog
          console.log("Ação de compartilhar cancelada pelo usuário.");
          toast({
            title: "Compartilhamento Cancelado",
          });
        } else if (err.name === 'NotAllowedError') {
          // Permission denied or not allowed by browser policy
          console.warn("Permissão para Web Share API negada. Recorrendo à cópia do link.", err);
          toast({
            title: "Compartilhamento Indisponível",
            description: "Não foi possível usar o compartilhamento nativo. O link será copiado.",
            variant: "default", 
          });
          await handleCopyLink(); // Fallback
        } else {
          // Other unexpected errors
          console.error("Erro inesperado ao usar Web Share API. Recorrendo à cópia do link.", err);
          toast({
            title: "Erro ao Compartilhar",
            description: "Ocorreu um erro. O link será copiado como alternativa.",
            variant: "destructive",
          });
          await handleCopyLink(); // Fallback
        }
      }
    } else {
      // Fallback for browsers that don't support navigator.share or if not client
      await handleCopyLink();
    }
  };


  return (
    <footer className="border-t py-8 bg-background">
      <div className="container mx-auto text-sm text-muted-foreground grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-center">
        {/* Coluna da Esquerda */}
        <div className="text-center md:text-left space-y-1">
          <Link href="/referencias" className="inline-flex items-center text-primary hover:underline hover-scale-103 transition-transform">
            <BookText size={14} className="mr-1.5" />
            Fontes e Referências
          </Link>
        </div>

        {/* Coluna Central */}
        <div className="text-center">
          <p>&copy; {currentYear} Corpo em Disputa.</p>
          <p>Todos os direitos reservados.</p>
        </div>

        {/* Coluna Direita */}
        <div className="flex flex-col items-center md:items-end">
          {isClient && (
            <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="hover-scale-103 w-full md:w-auto">
                  <Share2 className="mr-2 h-4 w-4" />
                  Compartilhar
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2" align="end" sideOffset={5}>
                <div className="flex flex-col gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handlePrimaryShareAction();
                      setIsSharePopoverOpen(false); // Close main popover after action
                    }}
                    className="justify-start px-2 py-1.5"
                  >
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Compartilhar Link
                  </Button>

                  {/* Nested Popover for QR Code */}
                  <Popover open={isQrCodePopoverOpen} onOpenChange={setIsQrCodePopoverOpen}>
                    <PopoverTrigger asChild>
                       <Button variant="ghost" size="sm" className="justify-start px-2 py-1.5 w-full">
                        <QrCode className="mr-2 h-4 w-4" />
                        Gerar QR Code
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-3" align="end" side="left" sideOffset={5}>
                       <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-muted-foreground">Escaneie ou clique para ampliar.</p>
                        {currentUrl ? (
                          <button 
                            onClick={() => { setIsQrDialogOpen(true); setIsQrCodePopoverOpen(false); setIsSharePopoverOpen(false); }} 
                            className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring rounded-md overflow-hidden"
                            aria-label="Ampliar QR Code"
                          >
                            <Image
                              src={`https://placehold.co/150x150.png?text=${encodeURIComponent(isClient && currentUrl ? new URL(currentUrl).pathname.substring(0,10) || "/" : "...")}`}
                              alt="QR Code (clique para ampliar)"
                              width={150}
                              height={150}
                              data-ai-hint="qr code"
                              className="rounded-md"
                            />
                          </button>
                        ) : (
                          <p className="text-sm p-4">Gerando QR Code...</p>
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

      {/* Dialog for enlarged QR Code */}
      {isClient && currentUrl && (
        <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
          <DialogContent className="sm:max-w-xs p-4" hideCloseButton={true}> {/* hideCloseButton={true} é usado aqui */}
            <DialogHeader className="mb-2">
              <DialogTitle className="text-center">QR Code da Página</DialogTitle>
              <DialogDescription className="text-center">
                Escaneie para abrir em outro dispositivo.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center py-2">
                <Image
                  src={`https://placehold.co/250x250.png?text=${encodeURIComponent(isClient && currentUrl ? new URL(currentUrl).pathname || "/" : "...")}`}
                  alt="QR Code ampliado"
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
