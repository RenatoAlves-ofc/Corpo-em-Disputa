
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { toast } = useToast();

  const handleShare = async () => {
    const shareData = {
      title: document.title,
      text: "Confira este conteúdo interessante sobre o impacto dos medicamentos para emagrecer.",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast({
          title: "Conteúdo Compartilhado!",
          description: "O link foi compartilhado com sucesso.",
        });
      } catch (error) {
        console.error("Erro ao compartilhar:", error);
        // Não mostrar toast de erro se o usuário cancelar o compartilhamento
        if ((error as Error).name !== 'AbortError') {
          toast({
            title: "Erro ao Compartilhar",
            description: "Não foi possível compartilhar o conteúdo.",
            variant: "destructive",
          });
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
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
    }
  };

  return (
    <footer className="border-t py-8 bg-background">
      <div className="container mx-auto text-sm text-muted-foreground">
        <p className="text-center">&copy; {currentYear} Corpo em Disputa. Todos os direitos reservados.</p>
        <p className="mt-1 text-right">Um olhar crítico sobre a medicalização do corpo.</p>
        <div className="mt-4 text-right">
          <Button variant="outline" size="sm" onClick={handleShare} className="hover-scale-103">
            <Share2 className="mr-2 h-4 w-4" />
            Compartilhar Página
          </Button>
        </div>
      </div>
    </footer>
  );
}
