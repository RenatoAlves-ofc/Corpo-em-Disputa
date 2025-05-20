
"use client";

import { usePathname } from "next/navigation";
import { Leaf, ZoomIn, ZoomOut, Menu, Languages, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import React, { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context"; 
import { DelayedLink } from "@/components/shared/delayed-link";

// Helper function to safely get and format translated string with markup
const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any): string => {
  const rawText = tFunction(textKey);
  if (typeof rawText === 'string') {
    return rawText
      .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
      .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
  }
  // console.warn(`[MainNav] Translation for key '${textKey}' was not a string. Received:`, rawText);
  return typeof textKey === 'string' ? textKey.replace(/<[^>]*>/g, '') : '';
};


type NavItemConfig = {
  href: string;
  labelKey: string;
};

const navItemConfigs: NavItemConfig[] = [
  { href: "/", labelKey: "navigation.home" },
  { href: "/medicamentos", labelKey: "navigation.medications" },
  { href: "/midia-e-estetica", labelKey: "navigation.mediaAndAesthetics" },
  { href: "/dados-reais", labelKey: "navigation.realData" },
  { href: "/glossario", labelKey: "navigation.glossary" },
  { href: "/mitos-e-verdades", labelKey: "navigation.mythsAndTruths" },
  { href: "/corpo-historia-cultura", labelKey: "navigation.historyAndCulture" },
];

function ZoomController() {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [inputValue, setInputValue] = useState("100");
  const [isClient, setIsClient] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    setInputValue(zoomLevel.toString());
  }, [zoomLevel]);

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
      setInputValue(zoomLevel.toString()); 
    }
  };
  
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
      (e.target as HTMLInputElement).blur(); 
    }
  };

  const decreaseZoom = () => {
    updateZoom(zoomLevel - 5);
  };

  const increaseZoom = () => {
    updateZoom(zoomLevel + 5);
  };

  const translatedDecreaseAriaLabel = t('zoomController.decreaseAriaLabel');
  const translatedIncreaseAriaLabel = t('zoomController.increaseAriaLabel');
  const translatedInputAriaLabel = t('zoomController.inputAriaLabel');
  const translatedTitle = t('zoomController.title', { zoomLevel: zoomLevel.toString() });

  if (!isClient) {
    // Simplified placeholder for SSR
    return (
        <div className="flex flex-col items-center gap-1 w-auto">
            <div className="flex items-center gap-1 mt-0.5">
                <div className="w-16 h-7 px-1 text-center text-xs tabular-nums bg-transparent"/>
                <span className="text-xs text-muted-foreground">%</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="h-7 w-7 bg-muted rounded-sm animate-pulse" />
                <div className="w-[100px] md:w-[110px] h-2 bg-muted rounded-full animate-pulse" />
                <div className="h-7 w-7 bg-muted rounded-sm animate-pulse" />
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-0.5 w-auto" title={translatedTitle || `Controlador de Zoom: ${zoomLevel}%`}>
       <div className="flex items-center gap-1 mb-1">
        <Button variant="ghost" size="icon" onClick={decreaseZoom} className="h-7 w-7" aria-label={translatedDecreaseAriaLabel || "Diminuir zoom"}>
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Slider
          value={[zoomLevel]}
          min={75}
          max={125}
          step={1}
          className="w-[90px] md:w-[100px]"
          onValueChange={handleSliderChange}
          aria-labelledby="zoom-percentage-label"
        />
        <Button variant="ghost" size="icon" onClick={increaseZoom} className="h-7 w-7" aria-label={translatedIncreaseAriaLabel || "Aumentar zoom"}>
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex items-center gap-1">
        <Input
          id="zoom-percentage-label"
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          className="w-14 h-7 px-1 text-center text-xs tabular-nums bg-transparent border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
          min="75"
          max="125"
          aria-label={translatedInputAriaLabel || "Porcentagem do zoom"}
        />
        <span className="text-xs text-muted-foreground">%</span>
      </div>
    </div>
  );
}

function ThemeToggleButtonRedesigned() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled className="h-9 w-9">
        <Sun className="h-5 w-5" />
      </Button>
    );
  }

  const isDarkMode = theme === "dark";
  const toggleTheme = () => setTheme(isDarkMode ? "light" : "dark");
  const ariaLabel = isDarkMode ? t('themeToggleButton.switchToLight') : t('themeToggleButton.switchToDark');
  
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={ariaLabel} title={ariaLabel} className="h-9 w-9">
      {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}


export default function MainNav() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { toast } = useToast();
  const { language, setLanguage, t } = useLanguage(); 

  const toggleLanguageHandler = () => {
    const newLang = language === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
    toast({
      title: t('toast.languageChangedTitle'),
      description: t('toast.languageChangedDescription', { lang: t(`lang.${newLang}`) }),
    });
  };

  const NavLink = ({ href, labelKey }: { href: string; labelKey: string }) => (
    <DelayedLink
      href={href}
      className={cn(
        "relative text-sm font-medium transition-colors hover:text-primary",
        "after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:bg-primary after:scale-x-0 after:transition-transform after:duration-300 after:ease-out",
        pathname === href ? "text-primary after:scale-x-100" : "text-muted-foreground hover:after:scale-x-100"
      )}
      onClick={() => setIsSheetOpen(false)}
      aria-current={pathname === href ? "page" : undefined}
    >
      <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(labelKey, t) }} />
    </DelayedLink>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <DelayedLink href="/" className="flex items-center gap-2 group" onClick={() => setIsSheetOpen(false)}>
          <Leaf className="h-7 w-7 text-primary transition-transform group-hover:rotate-12" />
          <span className="font-bold text-xl text-foreground" dangerouslySetInnerHTML={{ __html: getFormattedHtml('siteTitle', t) }} />
        </DelayedLink>

        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navItemConfigs.map((item) => (
            <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
          ))}
        </nav>
        
        <div className="flex items-center gap-1 md:gap-2">
          <div className="hidden md:flex">
            <ZoomController />
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleLanguageHandler} 
            aria-label={t(language === 'pt' ? 'navigation.changeToEnglish' : 'navigation.changeToPortuguese')}
            className="hidden md:inline-flex h-9 w-9" 
            title={t(language === 'pt' ? 'navigation.changeToEnglish' : 'navigation.changeToPortuguese')}
          >
            <Languages className="h-5 w-5" />
          </Button>
          <ThemeToggleButtonRedesigned />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">{t('navigation.openMenu')}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] p-0">
              <div className="flex flex-col space-y-4 p-4">
                <DelayedLink href="/" className="flex items-center gap-2 mb-3" onClick={() => setIsSheetOpen(false)}>
                  <Leaf className="h-7 w-7 text-primary" />
                  <span className="font-bold text-xl" dangerouslySetInnerHTML={{ __html: getFormattedHtml('siteTitle', t) }} />
                </DelayedLink>
                <nav className="flex flex-col space-y-3">
                  {navItemConfigs.map((item) => (
                    <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
                  ))}
                </nav>
                 <div className="pt-4 border-t border-border">
                   <ZoomController />
                 </div>
                 <div className="pt-4 mt-2 border-t border-border">
                    <Button variant="outline" onClick={toggleLanguageHandler} className="w-full">
                      <Languages className="mr-2 h-5 w-5" />
                      <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(language === 'pt' ? 'navigation.changeToEnglish' : 'navigation.changeToPortuguese', t) }} />
                    </Button>
                  </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
