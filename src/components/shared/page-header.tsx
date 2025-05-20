import { cn } from "@/lib/utils";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: ReactNode; // Alterado de string para ReactNode
  subtitle?: string;
  className?: string;
}

export function PageHeader({ title, subtitle, className }: PageHeaderProps) {
  return (
    <div className={cn("mb-10 md:mb-12 text-center", className)}>
      <AnimatedScrollWrapper animation="translate-y-up">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground">
          {title}
        </h1>
      </AnimatedScrollWrapper>
      {subtitle && (
        <AnimatedScrollWrapper animation="translate-y-up" delay={0.1}>
          <p className="mt-3 text-lg text-muted-foreground sm:text-xl">
            {subtitle}
          </p>
        </AnimatedScrollWrapper>
      )}
    </div>
  );
}
