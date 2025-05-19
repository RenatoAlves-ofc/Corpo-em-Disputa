
import type { Metadata } from 'next';
import { Lora, Geist_Mono } from 'next/font/google'; // Changed Geist to Lora
import './globals.css';
import { ThemeProvider } from '@/components/theme/theme-provider';
import MainNav from '@/components/layout/main-nav';
import Footer from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { LanguageProvider } from '@/contexts/language-context';

// Instantiate Lora font
const lora = Lora({
  variable: '--font-lora',
  subsets: ['latin'],
  display: 'swap', // Added for better font loading
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Metadata will be updated dynamically based on language in page.tsx files
// export const metadata: Metadata = {
// title: 'Corpo em Disputa | Body Undone',
// description: 'Explorando criticamente o uso de medicamentos para emagrecer e seus impactos na saúde, mídias sociais e padrões estéticos.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        suppressHydrationWarning={true}
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          lora.variable, // Use Lora variable
          geistMono.variable
        )}
      >
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="relative flex min-h-screen flex-col">
              <MainNav />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
