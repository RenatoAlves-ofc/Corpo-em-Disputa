
"use client";

import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from 'react';
import { cn } from "@/lib/utils";

interface DelayedLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>, LinkProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  // onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void; // onClick is part of AnchorHTMLAttributes
}

export function DelayedLink({ children, href, className, delay = 500, onClick, ...props }: DelayedLinkProps) {
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    let proceedWithNavigation = true;

    if (onClick) {
      onClick(event);
    }

    // Check if default was prevented by the passed onClick handler
    if (event.defaultPrevented) {
      proceedWithNavigation = false;
    }

    if (proceedWithNavigation && href) {
      event.preventDefault(); // Prevent NextLink's default navigation
      setTimeout(() => {
        router.push(href.toString());
      }, delay);
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={cn(className)} {...props}>
      {children}
    </Link>
  );
}
