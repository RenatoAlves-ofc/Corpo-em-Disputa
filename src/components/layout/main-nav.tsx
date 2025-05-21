
"use client";

import { usePathname } from "next/navigation";
import { Menu, Languages, Sun, Moon, UserCircle } from "lucide-react"; // Removed Leaf, ZoomIn, ZoomOut
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import React, { useState, useEffect } from "react";
// import { Slider } from "@/components/ui/slider"; // Zoom controller removed for now
// import { Input } from "@/components/ui/input"; // Zoom controller removed for now
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context"; 
import { DelayedLink } from "@/components/shared/delayed-link";

const getFormattedHtml = (textKey: string, tFunction: (key: string, replacements?: Record<string, string>) => any, replacementsArg?: Record<string, string>): string => {
  if (typeof textKey !== 'string' || !textKey) {
    // console.warn(`[MainNav getFormattedHtml] called with invalid key: ${textKey}`);
    return '';
  }
  const rawText = tFunction(textKey, replacementsArg);

  if (typeof rawText === 'string') {
    if (rawText !== textKey) { // Only format if translation was found
      return rawText
        .replace(/__(.*?)__/g, '<u class="critical-alert-underline">$1</u>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground/90">$1</strong>')
        .replace(/_(.*?)_/g, '<em class="concept-italic">$1</em>');
    }
    return rawText; // Return the key itself if translation failed
  }
  // console.warn(`[MainNav getFormattedHtml] Translation for key '${textKey}' was NOT a string. Received:`, rawText, `Type: ${typeof rawText}. Falling back to the key itself.`);
  return String(textKey); 
};


type NavItemConfig = {
  href: string;
  labelKey: string;
};

// Updated nav items based on the major redesign prompt
const navItemConfigs: NavItemConfig[] = [
  { href: "/medicamentos", labelKey: "navigation.medications" },
  { href: "/midia-e-estetica", labelKey: "navigation.mediaAndAesthetics" },
  { href: "/impactos-sociais", labelKey: "navigation.socialImpacts" }, // New page
  { href: "/referencias", labelKey: "navigation.references" },
];

// ZoomController removed for now to simplify, can be re-added if needed
// function ZoomController() { ... }

function ThemeToggleButtonRedesigned() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { t, isLoadingTranslations } = useLanguage(); // Added isLoadingTranslations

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
  
  const ariaLabel = !isLoadingTranslations 
    ? (isDarkMode ? t('themeToggleButton.switchToLight') : t('themeToggleButton.switchToDark'))
    : (isDarkMode ? "Mudar para tema claro" : "Mudar para tema escuro");
  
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
        <span>{labelKey.split('.').pop()}...</span> // Basic fallback
      )}
    </DelayedLink>
  );
  
  const siteTitleHtml = isClient && !isLoadingTranslations ? getFormattedHtml('siteTitle', t) : "Corpo em Disputa";


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between"> {/* justify-between to push nav links and icons to right */}
        
        {/* Left: User Icon + Site Title */}
        <DelayedLink href="/" className="flex items-center gap-2 group" onClick={() => setIsSheetOpen(false)}>
          <UserCircle className="h-7 w-7 text-primary transition-transform group-hover:opacity-80" />
          <span className="font-bold text-xl text-foreground" dangerouslySetInnerHTML={{ __html: siteTitleHtml }} />
        </DelayedLink>

        {/* Center/Right: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navItemConfigs.map((item) => (
            <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
          ))}
        </nav>
        
        {/* Far Right: Utility Icons (Desktop & Mobile Trigger) */}
        <div className="flex items-center gap-1 md:gap-2"> {/* Removed ml-auto from here to keep it with nav links */}
          {/* ZoomController removed for now */}
          {/* <div className="hidden md:flex">
            <ZoomController />
          </div> */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleLanguageHandler} 
            aria-label={isClient && !isLoadingTranslations ? (language === 'pt' ? t('navigation.changeToEnglish') : t('navigation.changeToPortuguese')) : "Change language"}
            className="hidden md:inline-flex h-9 w-9" 
            title={isClient && !isLoadingTranslations ? (language === 'pt' ? t('navigation.changeToEnglish') : t('navigation.changeToPortuguese')) : "Change language"}
          >
            <Languages className="h-5 w-5" />
          </Button>
          <ThemeToggleButtonRedesigned />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">{isClient && !isLoadingTranslations ? t('navigation.openMenu') : "Open menu"}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] p-0">
              <div className="flex flex-col space-y-4 p-4">
                <DelayedLink href="/" className="flex items-center gap-2 mb-3" onClick={() => setIsSheetOpen(false)}>
                  <UserCircle className="h-7 w-7 text-primary" />
                  <span className="font-bold text-xl" dangerouslySetInnerHTML={{ __html: siteTitleHtml }} />
                </DelayedLink>
                <nav className="flex flex-col space-y-3">
                   {/* Adding Home link for mobile explicitly as it's not in navItemConfigs */}
                  <DelayedLink
                    href="/"
                    className={cn(
                      "relative text-sm font-medium transition-colors hover:text-primary",
                      pathname === "/" ? "text-primary" : "text-muted-foreground"
                    )}
                    onClick={() => setIsSheetOpen(false)}
                    aria-current={pathname === "/" ? "page" : undefined}
                  >
                    <span dangerouslySetInnerHTML={{ __html: getFormattedHtml('navigation.home', t) }} />
                  </DelayedLink>
                  {navItemConfigs.map((item) => (
                    <NavLink key={item.href} href={item.href} labelKey={item.labelKey} />
                  ))}
                </nav>
                 {/* ZoomController removed from sheet for now */}
                 {/* <div className="pt-4 border-t border-border">
                   <ZoomController />
                 </div> */}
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

