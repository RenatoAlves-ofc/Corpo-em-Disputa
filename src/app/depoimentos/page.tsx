
import type { Metadata } from 'next';
import { SectionContainer } from "@/components/shared/section-container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { MessageCircleWarning, Edit3, UserCircle } from "lucide-react";
import { AnimatedScrollWrapper } from "@/components/animated/animated-scroll-wrapper";

export async function generateMetadata(): Promise<Metadata> {
  // Como esta página não usa o LanguageContext para seu conteúdo principal,
  // os metadados serão estáticos em português por enquanto.
  return {
    title: "Depoimentos Reais | Corpo em Disputa",
    description: "Relatos anônimos e curados de pessoas que usaram medicamentos para emagrecer e suas reflexões.",
  };
}

const testimonials = [
  {
    id: 1,
    alias: "Sofia, 28 anos",
    story: "Comecei a usar [medicamento X] por indicação de uma amiga para 'secar' para o verão. No início, perdi peso rápido, mas os efeitos colaterais eram terríveis: insônia, coração acelerado e uma ansiedade que eu nunca tinha sentido. Parei depois de dois meses, mas a relação com meu corpo ficou ainda mais complicada.",
    reflection: "Hoje entendo que não existe solução mágica e que a pressão estética me levou a uma decisão arriscada."
  },
  {
    id: 2,
    alias: "Carlos, 45 anos",
    story: "Meu médico receitou [medicamento Y] por conta da obesidade e diabetes. Ajudou a controlar o açúcar e perdi bastante peso, o que melhorou minha mobilidade. Tive algumas náuseas no começo, mas passou. O acompanhamento médico foi fundamental.",
    reflection: "Para mim, foi uma ferramenta importante dentro de um tratamento maior, não uma questão puramente estética."
  },
  {
    id: 3,
    alias: "Ana, 19 anos",
    story: "Vi influenciadoras usando [medicamento Z] e comprei pela internet. Queria emagrecer para uma festa. Tive taquicardia e fui parar no hospital. Foi um susto enorme. Nunca mais tomo nada sem orientação médica.",
    reflection: "A internet pode ser muito perigosa. A busca por um padrão me cegou para os riscos."
  },
  {
    id: 4,
    alias: "Lúcia, 35 anos",
    story: "Usei [medicamento W] por anos, com receita, para controlar o apetite. Funcionava, mas quando parava, engordava o dobro. Vivia num ciclo vicioso e com medo constante dos efeitos a longo prazo. Decidi buscar terapia e nutricionista para mudar minha relação com a comida.",
    reflection: "Percebi que o problema era mais profundo do que apenas o peso na balança."
  }
];

export default function DepoimentosPage() {
  // Esta página atualmente não usa o LanguageContext para seu conteúdo principal.
  // Se a internacionalização for necessária aqui, o conteúdo 'testimonials'
  // e os textos fixos precisariam ser movidos para os arquivos de tradução.
  // O useEffect para document.documentElement.lang pode ser adicionado se o LanguageContext for usado.

  return (
    <SectionContainer>
      <PageHeader
        title="Depoimentos Reais"
        subtitle="Relatos anônimos e curados de pessoas que usaram medicamentos para emagrecer."
      />

      <AnimatedScrollWrapper>
        <Alert variant="destructive" className="mb-10">
          <MessageCircleWarning className="h-5 w-5" />
          <AlertTitle>Atenção: Conteúdo Sensível</AlertTitle>
          <AlertDescription>
            Os depoimentos a seguir podem conter relatos sobre experiências difíceis, transtornos alimentares e questões de saúde mental. Leia com cuidado e priorize seu bem-estar. Se precisar de ajuda, procure um profissional.
          </AlertDescription>
        </Alert>
      </AnimatedScrollWrapper>

      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <AnimatedScrollWrapper key={testimonial.id} delay={index * 0.1}>
            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 group-hover-scale-102">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <UserCircle className="w-10 h-10 text-muted-foreground" />
                  <CardTitle className="text-xl">{testimonial.alias}</CardTitle>
                </div>
                <CardDescription className="italic">"{testimonial.story}"</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {testimonial.reflection && (
                  <>
                    <h4 className="font-semibold mt-4 mb-1 text-foreground flex items-center">
                      <Edit3 size={16} className="mr-2 text-primary" /> Reflexão:
                    </h4>
                    <p className="text-sm text-muted-foreground">{testimonial.reflection}</p>
                  </>
                )}
              </CardContent>
            </Card>
          </AnimatedScrollWrapper>
        ))}
      </div>

      <AnimatedScrollWrapper className="mt-12 text-center" delay={testimonials.length * 0.1}>
        <Card className="inline-block p-6 bg-secondary dark:bg-card">
          <CardContent>
            <p className="text-muted-foreground">
              Estes depoimentos são experiências individuais e não representam a totalidade dos casos.
              O objetivo é promover a reflexão e o diálogo consciente sobre o tema.
            </p>
            <p className="mt-2 text-sm text-primary font-semibold">
              Se você tem uma história para compartilhar e gostaria de contribuir (de forma anônima), entre em contato através de nossos canais (Nota: funcionalidade de envio não implementada).
            </p>
          </CardContent>
        </Card>
      </AnimatedScrollWrapper>
    </SectionContainer>
  );
}
