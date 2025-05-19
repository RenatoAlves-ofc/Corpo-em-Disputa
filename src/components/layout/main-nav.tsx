
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, ZoomIn, QrCode as QrCodeIcon } from "lucide-react"; // Added ZoomIn
import { ThemeToggleButton } from "@/components/theme/theme-toggle-button";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/medicamentos", label: "Medicamentos" },
  { href: "/midia-e-estetica", label: "Mídia e Estética" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/dados-reais", label: "Dados Reais" },
];

function ZoomController() {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      document.body.style.zoom = `${zoomLevel}%`;
    }
    // Cleanup function to reset zoom when component unmounts or page changes
    return () => {
      if (isClient) {
        document.body.style.zoom = '100%';
      }
    };
  }, [zoomLevel, isClient]);

  const handleZoomChange = useCallback((value: number[]) => {
    setZoomLevel(value[0]);
  }, []);

  if (!isClient) {
    // Return a placeholder or null to avoid rendering on server and prevent hydration errors
    return <div className="flex items-center gap-2 h-[40px] w-[200px]"><ZoomIn className="h-5 w-5 text-muted-foreground" /> <div className="w-[100px] md:w-[120px] h-2 bg-muted rounded-full" /> <span className="text-xs text-muted-foreground w-10 text-right">100%</span></div>;
  }

  return (
    <div className="flex items-center gap-2" title={`Zoom da página: ${zoomLevel}%`}>
      <ZoomIn className="h-5 w-5 text-muted-foreground" />
      <Slider
        defaultValue={[100]}
        min={75}
        max={125}
        step={1}
        className="w-[100px] md:w-[120px]"
        onValueChange={handleZoomChange}
        aria-label="Controlar zoom da página"
      />
      <span className="text-xs text-muted-foreground w-10 text-right tabular-nums">{zoomLevel}%</span>
    </div>
  );
}

export default function MainNav() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-muted-foreground"
      )}
      onClick={() => setIsSheetOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Corpo em Disputa</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
        
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex">
            <ZoomController />
          </div>
          <ThemeToggleButton />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col space-y-6 p-6">
                <Link href="/" className="flex items-center gap-2 mb-4" onClick={() => setIsSheetOpen(false)}>
                  <Leaf className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">Corpo em Disputa</span>
                </Link>
                {navItems.map((item) => (
                  <NavLink key={item.href} href={item.href} label={item.label} />
                ))}
                 <div className="pt-4 border-t border-border">
                   <ZoomController />
                 </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
