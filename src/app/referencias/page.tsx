
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ExternalLink, Pill, Tv, Brain, Scale, BarChart3, MessageSquareText, BookOpenCheck, Building, FlaskConical, Newspaper } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

interface ReferenceItem {
  id: string;
  title: string;
  author: string;
  summary: string;
  url: string;
  type: 'Ciência' | 'Jornalismo' | 'Órgão Oficial' | 'Documento Legal' | 'Artigo de Opinião' | 'Relatório' | 'Pesquisa';
  year?: number;
  aiHint?: string; // For placeholder images if we decide to add them
}

interface ReferenceCategory {
  id: string;
  title: string;
  icon: JSX.Element;
  description?: string;
  items: ReferenceItem[];
}

const detailedReferenceCategories: ReferenceCategory[] = [
  {
    id: "medicamentos",
    title: "Medicamentos para Emagrecer",
    icon: <Pill size={28} className="mr-3 text-primary"/>,
    description: "Informações científicas, estudos clínicos, diretrizes e regulamentações sobre fármacos utilizados para perda de peso.",
    items: [
      {
        id: "med-1",
        title: "Uso de Semaglutida para Obesidade: Uma Revisão Sistemática (Exemplo)",
        author: "Journal of Advanced Medical Research",
        summary: "Esta revisão analisa a eficácia e segurança da semaglutida em pacientes com obesidade, com base em ensaios clínicos randomizados publicados entre 2022 e 2024. Aponta para uma significativa perda de peso, mas destaca a necessidade de monitoramento de efeitos colaterais gastrointestinais.",
        url: "https://www.example.com/semaglutide-review",
        type: "Ciência",
        year: 2024,
      },
      {
        id: "med-2",
        title: "Nota Técnica ANVISA sobre Novos Agonistas de GLP-1 (Exemplo)",
        author: "ANVISA (Agência Nacional de Vigilância Sanitária)",
        summary: "Documento oficial da ANVISA que estabelece critérios para a aprovação e monitoramento de novos medicamentos da classe dos agonistas do receptor GLP-1 no Brasil, incluindo requisitos de farmacovigilância.",
        url: "https://www.gov.br/anvisa/pt-br/example-link",
        type: "Órgão Oficial",
        year: 2023,
      },
    ]
  },
  {
    id: "midia-cultura",
    title: "Mídia, Influência e Cultura Estética",
    icon: <Tv size={28} className="mr-3 text-primary"/>,
    description: "Análises sobre o papel das mídias sociais e tradicionais na construção de padrões estéticos e na promoção da medicalização.",
    items: [
      {
        id: "midia-1",
        title: "O Impacto do TikTok na Imagem Corporal de Adolescentes Brasileiras (Exemplo)",
        author: "Revista Estudos da Comunicação",
        summary: "Pesquisa qualitativa que investiga como o consumo de conteúdo sobre dietas e 'corpos perfeitos' no TikTok se correlaciona com a insatisfação corporal e a busca por soluções rápidas para emagrecimento em jovens.",
        url: "https://www.example.com/tiktok-body-image",
        type: "Pesquisa",
        year: 2023,
      },
      {
        id: "midia-2",
        title: "Publicidade Velada de Emagrecedores por Influenciadores: Um Problema Ético (Exemplo)",
        author: "Observatório da Mídia",
        summary: "Artigo de opinião que discute as implicações éticas e legais da publicidade não sinalizada de medicamentos para emagrecer por influenciadores digitais, e a responsabilidade das plataformas.",
        url: "https://www.example.com/influencers-ethics",
        type: "Artigo de Opinião",
        year: 2022,
      }
    ]
  },
  {
    id: "psicologico",
    title: "Impactos Psicológicos e Distúrbios Alimentares",
    icon: <Brain size={28} className="mr-3 text-primary"/>,
    description: "Publicações sobre a relação entre pressão estética, uso de medicamentos e a saúde mental, incluindo transtornos alimentares.",
    items: [
       {
        id: "psico-1",
        title: "A Relação entre Uso de Medicamentos para Emagrecer e Sintomas de Ansiedade (Exemplo)",
        author: "Journal of Mental Health & Clinical Psychology",
        summary: "Estudo longitudinal que acompanha pacientes em uso de medicamentos para perda de peso, avaliando a incidência de sintomas de ansiedade e depressão ao longo do tratamento.",
        url: "https://www.example.com/meds-anxiety-study",
        type: "Ciência",
        year: 2024,
      },
    ]
  },
  {
    id: "etica-legislacao",
    title: "Ética, Legislação e Publicidade",
    icon: <Scale size={28} className="mr-3 text-primary"/>,
    description: "Documentos legais, normativas e discussões éticas sobre a comercialização e publicidade de medicamentos.",
    items: [
      {
        id: "etica-1",
        title: "Resolução CFM Nº XXXX/2023 - Prescrição de Medicamentos (Exemplo)",
        author: "Conselho Federal de Medicina (CFM)",
        summary: "Atualização das diretrizes do CFM para a prescrição de medicamentos para emagrecimento, enfatizando a avaliação individualizada e os riscos associados.",
        url: "https://portal.cfm.org.br/example-resolution",
        type: "Documento Legal",
        year: 2023,
      },
    ]
  },
  {
    id: "dados-estatisticas",
    title: "Dados e Estatísticas (Brasil e Mundo)",
    icon: <BarChart3 size={28} className="mr-3 text-primary"/>,
    description: "Relatórios e dados quantitativos sobre o consumo de medicamentos, obesidade e tendências de saúde pública.",
    items: [
      {
        id: "dados-1",
        title: "Relatório Global sobre Obesidade e Uso de Fármacos - OMS 2023 (Exemplo)",
        author: "Organização Mundial da Saúde (OMS)",
        summary: "Análise detalhada das tendências globais de obesidade e o crescente mercado de medicamentos para perda de peso, com dados de prevalência e gastos em saúde.",
        url: "https://www.who.int/example-obesity-report",
        type: "Relatório",
        year: 2023,
      },
    ]
  },
  {
    id: "depoimentos-narrativas",
    title: "Depoimentos e Narrativas Reais",
    icon: <MessageSquareText size={28} className="mr-3 text-primary"/>,
    description: "Reportagens e pesquisas que trazem à tona experiências de usuários e profissionais de saúde.",
    items: [
      {
        id: "depo-1",
        title: "Vozes da Experiência: Relatos sobre o Uso de Ozempic para Emagrecer (Exemplo)",
        author: "Portal de Notícias XYZ",
        summary: "Coletânea de depoimentos anônimos de indivíduos que utilizaram semaglutida (Ozempic) para fins de emagrecimento, abordando tanto os benefícios percebidos quanto os desafios e efeitos colaterais.",
        url: "https://www.example.com/ozempic-stories",
        type: "Jornalismo",
        year: 2024,
      },
    ]
  },
  {
    id: "fontes-institucionais",
    title: "Outras Fontes Institucionais Relevantes",
    icon: <Building size={28} className="mr-3 text-primary"/>,
    description: "Links diretos para organizações importantes na área da saúde e regulação.",
    items: [
      { id: "fi-1", title: "Organização Mundial da Saúde (OMS)", author: "OMS", summary: "Principal organização internacional de saúde pública.", url: "https://www.who.int", type: "Órgão Oficial" },
      { id: "fi-2", title: "ANVISA", author: "ANVISA", summary: "Agência Nacional de Vigilância Sanitária do Brasil.", url: "https://www.gov.br/anvisa/pt-br", type: "Órgão Oficial" },
      { id: "fi-3", title: "FDA (U.S. Food and Drug Administration)", author: "FDA", summary: "Agência regulatória de alimentos e medicamentos dos EUA.", url: "https://www.fda.gov", type: "Órgão Oficial" },
      { id: "fi-4", title: "Fiocruz (Fundação Oswaldo Cruz)", author: "Fiocruz", summary: "Instituição de pesquisa e desenvolvimento em saúde pública no Brasil.", url: "https://portal.fiocruz.br", type: "Órgão Oficial" },
      { id: "fi-5", title: "PubMed Central", author: "NCBI", summary: "Arquivo digital gratuito de literatura biomédica e de ciências da vida.", url: "https://www.ncbi.nlm.nih.gov/pmc/", type: "Ciência" },
      { id: "fi-6", title: "SciELO", author: "SciELO", summary: "Biblioteca científica eletrônica online de periódicos científicos.", url: "https://scielo.org", type: "Ciência" },
      { id: "fi-7", title: "Nexo Jornal", author: "Nexo Jornal", summary: "Jornal digital brasileiro com foco em jornalismo aprofundado.", url: "https://www.nexojornal.com.br", type: "Jornalismo" },
    ]
  }
];

export default function ReferenciasPage() {
  return (
    <SectionContainer>
      <PageHeader
        title="Referências e Fontes"
        subtitle="Consulte os materiais que embasam o conteúdo e as discussões apresentadas neste site."
      />

      <div className="space-y-12">
        {detailedReferenceCategories.map((category, categoryIndex) => (
          <AnimatedScrollWrapper key={category.id} delay={categoryIndex * 0.1}>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center mb-2">
                  {category.icon}
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                </div>
                {category.description && (
                  <CardDescription>{category.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {category.items.length > 0 ? (
                  <ul className="space-y-6">
                    {category.items.map((item, itemIndex) => (
                      <AnimatedScrollWrapper key={item.id} animation="fade-in" delay={(itemIndex * 0.05) + (categoryIndex * 0.1)}>
                        <li className="pb-6 border-b last:border-b-0 border-border/50">
                          <div className="flex justify-between items-start mb-1">
                            <Link
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group hover-scale-103"
                              aria-label={`Acessar ${item.title} (abre em nova aba)`}
                            >
                              <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                {item.title}
                                <ExternalLink size={16} className="ml-1.5 inline-block opacity-70 group-hover:opacity-100 transition-opacity" />
                              </h4>
                            </Link>
                            <Badge variant="outline" className="ml-2 shrink-0">{item.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">
                            <span className="font-medium text-foreground/80">Autor/Instituição:</span> {item.author}
                            {item.year && (
                              <span className="ml-2 text-xs">(Publicado em: {item.year})</span>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                        </li>
                      </AnimatedScrollWrapper>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">Nenhuma referência específica adicionada nesta categoria ainda.</p>
                )}
              </CardContent>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-16 p-6 bg-secondary dark:bg-card rounded-lg text-center" delay={detailedReferenceCategories.length * 0.1}>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold mb-3 text-foreground flex items-center justify-center">
                <BookOpenCheck size={24} className="mr-3 text-primary"/> Nota Sobre as Fontes
            </h3>
            <p className="text-muted-foreground">
              Priorizamos fontes oficiais, acadêmicas e de mídia com reconhecida credibilidade. A lista acima não é exaustiva e contém exemplos ilustrativos; representa os principais tipos de referências utilizadas e que podem ser consultadas para a construção do conteúdo do site. Encorajamos a busca por conhecimento mais aprofundado diretamente nas fontes citadas e em outras publicações relevantes.
            </p>
          </div>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}

