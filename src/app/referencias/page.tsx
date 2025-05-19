import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ExternalLink, BookOpenCheck } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const references = [
  {
    category: "Organizações de Saúde e Regulatórias",
    links: [
      { name: "Organização Mundial da Saúde (OMS)", url: "https://www.who.int" },
      { name: "ANVISA (Agência Nacional de Vigilância Sanitária)", url: "https://www.gov.br/anvisa/pt-br" },
      { name: "FDA (U.S. Food and Drug Administration)", url: "https://www.fda.gov" },
      { name: "EMA (European Medicines Agency)", url: "https://www.ema.europa.eu" },
      { name: "Fiocruz (Fundação Oswaldo Cruz)", url: "https://portal.fiocruz.br" },
      { name: "CFM (Conselho Federal de Medicina)", url: "https://portal.cfm.org.br" },
    ]
  },
  {
    category: "Periódicos Científicos e Bases de Dados",
    links: [
      { name: "PubMed Central", url: "https://www.ncbi.nlm.nih.gov/pmc/" },
      { name: "SciELO (Scientific Electronic Library Online)", url: "https://scielo.org" },
      { name: "The Lancet", url: "https://www.thelancet.com" },
      { name: "Nature Medicine", url: "https://www.nature.com/nm/" },
      { name: "New England Journal of Medicine (NEJM)", url: "https://www.nejm.org" },
    ]
  },
  {
    category: "Mídia e Informação Confiável",
    links: [
      { name: "Nexo Jornal", url: "https://www.nexojornal.com.br" },
      { name: "Agência Pública", url: "https://apublica.org" },
      { name: "El País Brasil", url: "https://brasil.elpais.com" },
      { name: "BBC Brasil", url: "https://www.bbc.com/portuguese" },
      { name: "SBEM (Sociedade Brasileira de Endocrinologia e Metabologia)", url: "https://www.endocrino.org.br" },
    ]
  }
];

export default function ReferenciasPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Referências e Fontes"
        subtitle="Consulte as fontes que embasam o conteúdo deste site."
      />

      <div className="space-y-10">
        {references.map((category, categoryIndex) => (
          <AnimatedScrollWrapper key={category.category} delay={categoryIndex * 0.1}>
            <Card className="hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <BookOpenCheck size={28} className="mr-3 text-primary"/>
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {category.links.map((link, linkIndex) => (
                     <AnimatedScrollWrapper key={link.url} animation="fade-in" delay={(linkIndex * 0.05) + (categoryIndex * 0.1)}>
                        <li className="text-muted-foreground hover:text-primary transition-colors">
                          <Link 
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center group hover-scale-103 transition-transform duration-200 ease-out"
                          >
                            {link.name}
                            <ExternalLink size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </li>
                     </AnimatedScrollWrapper>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg text-center" delay={references.length * 0.1}>
          <h3 className="text-xl font-semibold mb-3 text-foreground">Nota sobre as Fontes</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Priorizamos fontes oficiais, acadêmicas e de mídia com reconhecida credibilidade. A lista não é exaustiva, mas representa os principais tipos de referências consultadas. Encorajamos a busca por conhecimento aprofundado diretamente nas fontes.
          </p>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
