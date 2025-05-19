
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Share2, BookText } from "lucide-react"; // Adicionado BookText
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
      <div className="container mx-auto text-sm text-muted-foreground grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-center">
        {/* Coluna da Esquerda */}
        <div className="text-center md:text-left space-y-1">
          <p className="font-semibold text-foreground">Projeto Acadêmico</p>
          <p>Este site é parte de um Trabalho de Conclusão de Curso.</p>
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
        <div className="flex flex-col items-center md:items-end space-y-2">
          {/* Slogan removido daqui */}
          <Button variant="outline" size="sm" onClick={handleShare} className="hover-scale-103">
            <Share2 className="mr-2 h-4 w-4" />
            Compartilhar Página
          </Button>
        </div>
      </div>
    </footer>
  );
}
