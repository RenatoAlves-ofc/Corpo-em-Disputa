import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SectionContainerProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements; // Allow specifying the HTML tag
}

export function SectionContainer({ children, className, as: Tag = 'section', ...props }: SectionContainerProps) {
  return (
    <Tag className={cn("container mx-auto px-4 py-12 md:py-16 lg:py-20", className)} {...props}>
      {children}
    </Tag>
  );
}
