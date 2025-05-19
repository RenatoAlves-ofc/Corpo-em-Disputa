import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t py-8 bg-background">
      <div className="container mx-auto text-center text-sm text-muted-foreground">
        <p>&copy; {currentYear} Corpo em Disputa. Todos os direitos reservados.</p>
        <p className="mt-1">Um olhar crítico sobre a medicalização do corpo.</p>
      </div>
    </footer>
  );
}
