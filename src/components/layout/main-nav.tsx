
"use client";

import { usePathname } from "next/navigation";
import { Menu, Languages, Sun, Moon, UserCircle, ZoomIn, ZoomOut, Minus, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import React, { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";
import { DelayedLink } from "@/components/shared/delayed-link";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";

const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string | number>) => any, replacementsArg?: Record<string, string | number>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    return '';
  }
  const rawText = tFunction(textKey, replacementsArg);

  if (typeof rawText === 'string') {
    if (rawText !== textKey || !textKey.startsWith('navigation.') && !textKey.startsWith('footer.') && !textKey.startsWith('toast.') && !textKey.startsWith('ariaLabels.')) {
      return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    return rawText;
  }
  // console.warn(`[MainNav] Translation for key '${textKey}' was not a string. Received:`, rawText, `Type: ${typeof rawText}. Fallback to key itself.`);
  return String(textKey);
};


type NavItemConfig = {
  href: string;
  labelKey: string;
};

const navItemConfigs: NavItemConfig[] = [
  { href: "/", labelKey: "navigation.home" },
  { href: "/medicamentos", labelKey: "navigation.medications" },
  { href: "/midia-e-estetica", labelKey: "navigation.mediaAndAesthetics" },
  { href: "/dados-reais", labelKey: "navigation.data" },
  { href: "/mitos-e-verdades", labelKey: "navigation.myths" },
  { href: "/corpo-historia-cultura", labelKey: "navigation.historyCulture" },
  // { href: "/referencias", labelKey: "navigation.references" }, // Removed from navbar
];


function ThemeToggleButtonRedesigned() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { t, isLoadingTranslations } = useLanguage();

  useEffect(() => setMounted(true), []);

  if (!mounted || isLoadingTranslations) {
    return (
      <Button variant="ghost" size="icon" disabled className="h-9 w-9">
        <Sun className="h-5 w-5 opacity-50" />
      </Button>
    );
  }

  const isDarkMode = theme === "dark";
  const toggleTheme = () => setTheme(isDarkMode ? "light" : "dark");
  
  const ariaLabel = isDarkMode ? t('ariaLabels.theme.switchToLight') : t('ariaLabels.theme.switchToDark');
  
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={ariaLabel || (isDarkMode ? "Mudar para tema claro" : "Mudar para tema escuro")} title={ariaLabel || (isDarkMode ? "Mudar para tema claro" : "Mudar para tema escuro")} className="h-9 w-9">
      {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}


function ZoomController({ className }: { className?: string }) {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [inputValue, setInputValue] = useState("100");
  const { t, isLoadingTranslations } = useLanguage();

  useEffect(() => {
    document.body.style.zoom = `${zoomLevel}%`;
    setInputValue(zoomLevel.toString());
  }, [zoomLevel]);

  const handleZoomChange = (value: number) => {
    const newZoom = Math.max(75, Math.min(125, value));
    setZoomLevel(newZoom);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleInputBlur = () => {
    const numValue = parseInt(inputValue, 10);
    if (!isNaN(numValue)) {
      handleZoomChange(numValue);
    } else {
      setInputValue(zoomLevel.toString()); // Reset to current zoom if invalid
    }
  };
  
  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleInputBlur();
      (event.target as HTMLInputElement).blur(); // Remove focus
    }
  };

  if (isLoadingTranslations) {
    return <div className={cn("flex items-center gap-1 md:gap-2", className)}><Button variant="ghost" size="icon" disabled className="h-8 w-8"><Minus /></Button><span className="text-xs w-8 text-center">...%</span><Button variant="ghost" size="icon" disabled className="h-8 w-8"><Plus /></Button></div>;
  }

  return (
    <div className={cn("flex flex-col items-center gap-1 py-1 md:py-0 md:flex-row md:gap-2", className)}>
      <div className="flex items-center gap-0.5 md:gap-1">
        <Button variant="ghost" size="icon" onClick={() => handleZoomChange(zoomLevel - 1)} disabled={zoomLevel <= 75} aria-label={t('ariaLabels.zoom.decrease')} title={t('ariaLabels.zoom.decrease')} className="h-8 w-8">
          <ZoomOut />
        </Button>
        <Input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          className="w-12 h-8 text-center border-none shadow-none focus-visible:ring-0 bg-transparent text-xs p-0"
          aria-label={t('ariaLabels.zoom.percentageInput')}
        />
         <span className="text-xs">%</span>
        <Button variant="ghost" size="icon" onClick={() => handleZoomChange(zoomLevel + 1)} disabled={zoomLevel >= 125} aria-label={t('ariaLabels.zoom.increase')} title={t('ariaLabels.zoom.increase')} className="h-8 w-8">
          <ZoomIn />
        </Button>
      </div>
      <Slider
        value={[zoomLevel]}
        onValueChange={(value) => handleZoomChange(value[0])}
        min={75}
        max={125}
        step={1}
        className="w-20 md:w-24 h-auto"
        aria-label={t('ariaLabels.zoom.slider')}
      />
    </div>
  );
}


export default function MainNav() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { toast } = useToast();
  const { language, setLanguage, t, isLoadingTranslations } = useLanguage();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const toggleLanguageHandler = () => {
    const newLang = language === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
    if (isClient && !isLoadingTranslations) {
        toast({
            title: t('toast.languageChangedTitle'),
            description: t('toast.languageChangedDescription', { lang: t(`lang.${newLang}`) }),
        });
    }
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
      {isClient && !isLoadingTranslations ? (
        <span dangerouslySetInnerHTML={{ __html: getFormattedHtml(labelKey, t) }} />
      ) : (
        <span>{labelKey.split('.').pop()?.replace(/([A-Z])/g, ' $1').trim() || "..."}</span>
      )}
    </DelayedLink>
  );
  
  const siteTitleHtml = isClient && !isLoadingTranslations ? getFormattedHtml('siteTitle', t) : "**Corpo em Disputa**";


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        
        <DelayedLink href="/" className="mr-4 flex items-center gap-2 group" onClick={() => setIsSheetOpen(false)}>
          <UserCircle className="h-7 w-7 text-primary transition-transform group-hover:opacity-80" />
          <span className="font-bold text-lg text-foreground" dangerouslySetInnerHTML={{ __html: siteTitleHtml }} />
        </DelayedLink>

        <nav className="hidden md:flex items-center space-x-3 lg:space-x-4">
          {navItemConfigs.map((item) => (
            <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
          ))}
        </nav>
        
        <div className="flex items-center gap-1 md:gap-0.5 ml-auto">
          <div className="hidden lg:flex mr-2">
             <ZoomController />
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleLanguageHandler} 
            aria-label={isClient && !isLoadingTranslations ? (language === 'pt' ? t('ariaLabels.language.changeToEnglish') : t('ariaLabels.language.changeToPortuguese')) : "Mudar idioma"}
            className="h-9 w-9" 
            title={isClient && !isLoadingTranslations ? (language === 'pt' ? t('ariaLabels.language.changeToEnglish') : t('ariaLabels.language.changeToPortuguese')) : "Mudar idioma"}
          >
            <Languages className="h-5 w-5" />
          </Button>
          <ThemeToggleButtonRedesigned />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">{isClient && !isLoadingTranslations ? t('ariaLabels.menu.open') : "Abrir menu"}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] p-0">
              <div className="flex flex-col h-full">
                <div className="p-4 border-b">
                    <DelayedLink href="/" className="flex items-center gap-2 mb-3" onClick={() => setIsSheetOpen(false)}>
                    <UserCircle className="h-7 w-7 text-primary" />
                    <span className="font-bold text-lg" dangerouslySetInnerHTML={{ __html: siteTitleHtml }} />
                    </DelayedLink>
                </div>
                <nav className="flex flex-col space-y-3 p-4 flex-grow">
                  {navItemConfigs.map((item) => (
                    <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
                  ))}
                </nav>
                 <div className="p-4 border-t lg:hidden">
                   <ZoomController className="flex-col items-start" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
