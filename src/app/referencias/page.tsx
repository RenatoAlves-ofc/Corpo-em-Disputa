
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ExternalLink, BookOpenCheck, Building, FlaskConical, Newspaper } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

const referenceCategories = [
  {
    id: "orgs",
    title: "Organizações de Saúde e Regulatórias",
    icon: <Building size={28} className="mr-3 text-primary"/>,
    links: [
      { name: "Organização Mundial da Saúde (OMS)", url: "https://www.who.int" },
      { name: "ANVISA (Agência Nacional de Vigilância Sanitária)", url: "https://www.gov.br/anvisa/pt-br" }, // Corrected URL
      { name: "FDA (U.S. Food and Drug Administration)", url: "https://www.fda.gov" },
      { name: "EMA (European Medicines Agency)", url: "https://www.ema.europa.eu" },
      { name: "Fiocruz (Fundação Oswaldo Cruz)", url: "https://portal.fiocruz.br" },
      { name: "CFM (Conselho Federal de Medicina)", url: "https://portal.cfm.org.br" },
    ]
  },
  {
    id: "periodicos",
    title: "Periódicos Científicos e Bases de Dados",
    icon: <FlaskConical size={28} className="mr-3 text-primary"/>,
    links: [
      { name: "PubMed Central", url: "https://www.ncbi.nlm.nih.gov/pmc/" },
      { name: "SciELO (Scientific Electronic Library Online)", url: "https://scielo.org" },
      { name: "The Lancet", url: "https://www.thelancet.com" },
      { name: "Nature Medicine", url: "https://www.nature.com/nm/" },
      { name: "New England Journal of Medicine (NEJM)", url: "https://www.nejm.org" },
    ]
  },
  {
    id: "midia",
    title: "Mídia e Informação Confiável",
    icon: <Newspaper size={28} className="mr-3 text-primary"/>,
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
        {referenceCategories.map((category, categoryIndex) => (
          <AnimatedScrollWrapper key={category.id} delay={categoryIndex * 0.1}>
            <Card className="hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  {category.icon}
                  {category.title}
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
                            aria-label={`Acessar ${link.name} (abre em nova aba)`}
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

      <AnimatedScrollWrapper className="mt-12 p-6 bg-secondary dark:bg-card rounded-lg text-center" delay={referenceCategories.length * 0.1}>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold mb-3 text-foreground flex items-center justify-center">
                <BookOpenCheck size={24} className="mr-3 text-primary"/> Nota Sobre as Fontes
            </h3>
            <p className="text-muted-foreground">
              Priorizamos fontes oficiais, acadêmicas e de mídia com reconhecida credibilidade. A lista acima não é exaustiva, mas representa os principais tipos de referências utilizadas para a construção do conteúdo do site. Encorajamos a busca por conhecimento mais aprofundado diretamente nas fontes citadas.
            </p>
          </div>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
