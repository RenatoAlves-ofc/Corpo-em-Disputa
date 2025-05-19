
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, ZoomIn, ZoomOut } from "lucide-react"; // Added ZoomOut
import { ThemeToggleButton } from "@/components/theme/theme-toggle-button";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input"; // Added Input

const navItems = [
  { href: "/", label: "Início" },
  { href: "/medicamentos", label: "Medicamentos" },
  { href: "/midia-e-estetica", label: "Mídia e Estética" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/dados-reais", label: "Dados Reais" },
];

function ZoomController() {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [inputValue, setInputValue] = useState("100");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Set initial inputValue based on zoomLevel when client mounts
    setInputValue(zoomLevel.toString());
  }, []);

  useEffect(() => {
    if (isClient) {
      document.body.style.zoom = `${zoomLevel}%`;
    }
    return () => {
      if (isClient) {
        document.body.style.zoom = '100%';
      }
    };
  }, [zoomLevel, isClient]);

  const updateZoom = (newZoom: number) => {
    const clampedZoom = Math.max(75, Math.min(125, newZoom));
    setZoomLevel(clampedZoom);
    setInputValue(clampedZoom.toString());
  };

  const handleSliderChange = (value: number[]) => {
    updateZoom(value[0]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputBlur = () => {
    const parsedValue = parseInt(inputValue, 10);
    if (!isNaN(parsedValue)) {
      updateZoom(parsedValue);
    } else {
      // Reset to current zoomLevel if input is invalid
      setInputValue(zoomLevel.toString());
    }
  };
  
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
      e.currentTarget.blur(); // Optionally blur input on Enter
    }
  };

  const decreaseZoom = () => {
    updateZoom(zoomLevel - 1);
  };

  const increaseZoom = () => {
    updateZoom(zoomLevel + 1);
  };

  if (!isClient) {
    return (
      <div className="flex flex-col items-center gap-1 w-[180px] md:w-[200px]" title="Controlar zoom da página">
        <div className="flex items-center gap-1 h-7">
          <div className="w-12 h-full bg-muted rounded-md animate-pulse" /> {/* Placeholder for input */}
          <span className="text-xs text-muted-foreground">%</span>
        </div>
        <div className="flex items-center gap-2 h-7 w-full">
          <div className="h-full w-7 bg-muted rounded-md animate-pulse" /> {/* Placeholder for ZoomOut button */}
          <div className="w-[100px] md:w-[120px] h-2 bg-muted rounded-full animate-pulse" /> {/* Placeholder for slider track */}
          <div className="h-full w-7 bg-muted rounded-md animate-pulse" /> {/* Placeholder for ZoomIn button */}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1 w-auto" title={`Zoom da página: ${zoomLevel}%`}>
      <div className="flex items-center gap-1">
        <Input
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          className="w-16 h-7 px-1 text-center text-xs tabular-nums bg-transparent border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
          min="75"
          max="125"
          aria-label="Nível de zoom em porcentagem"
        />
        <span className="text-xs text-muted-foreground">%</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={decreaseZoom} className="h-7 w-7" aria-label="Diminuir zoom">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Slider
          value={[zoomLevel]}
          min={75}
          max={125}
          step={1}
          className="w-[100px] md:w-[110px]"
          onValueChange={handleSliderChange}
          aria-labelledby="zoom-percentage-label"
        />
        <Button variant="ghost" size="icon" onClick={increaseZoom} className="h-7 w-7" aria-label="Aumentar zoom">
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>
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
        
        <div className="flex items-center gap-2 md:gap-3"> {/* Adjusted gap for better spacing */}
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
