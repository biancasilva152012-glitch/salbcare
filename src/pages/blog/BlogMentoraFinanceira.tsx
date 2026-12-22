import SEOHead from "@/components/SEOHead";
import blogImage from "@/assets/blog/gestao-financeira.jpg";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { buildBlogPostingSchema, buildBreadcrumbSchema } from "@/components/blog/blogSchema";

const SLUG = "organizacao-financeira-mentora";
const TITLE = "Organização Financeira para Profissionais de Saúde com uma Mentora Financeira";

const BlogMentoraFinanceira = () => (
  <>
    <SEOHead
      title="Organização financeira no consultório com mentora IA | SalbCare"
      description="Como dentistas, fisioterapeutas, médicos e psicólogos autônomos organizam o dinheiro do consultório com ajuda de uma mentora financeira com IA: imposto, preço e reserva."
      canonical={`/journal/${SLUG}`}
      ogType="article"
      ogImage={`https://salbcare.com${blogImage}`}
      keywords={["organização financeira consultório", "mentora financeira", "finanças profissional de saúde", "carnê leão"]}
      publishedTime="2026-11-30"
      modifiedTime="2026-11-30"
      jsonLd={[
        buildBlogPostingSchema({
          slug: SLUG, headline: TITLE,
          description: "Como dentistas, fisioterapeutas, médicos e psicólogos autônomos organizam o dinheiro do consultório com ajuda de uma mentora financeira com IA: imposto, preço e reserva.",
          image: blogImage, datePublished: "2026-11-30", dateModified: "2026-11-30",
          category: "Finanças", keywords: ["organização financeira consultório", "mentora financeira", "finanças profissional de saúde"],
        }),
        buildBreadcrumbSchema(TITLE, SLUG),
      ]}
    />
    <article className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
        <BlogBreadcrumb articleTitle="Mentora Financeira" />

        <header className="space-y-3">
          <p className="text-xs text-primary font-semibold uppercase tracking-wider">Finanças</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
            Organização Financeira para Profissionais de Saúde com uma Mentora Financeira
          </h1>
          <p className="text-muted-foreground text-base">
            Como dentistas, fisioterapeutas, médicos e psicólogos autônomos organizam o dinheiro do consultório com ajuda de uma mentora financeira com IA: imposto, preço e reserva.
          </p>
          <time className="text-xs text-muted-foreground" dateTime="2026-11-30">30 de novembro de 2026</time>
        </header>

        <img src={blogImage} alt="Profissional de saúde organizando as finanças do consultório no celular" width={1200} height={672} className="rounded-xl w-full object-cover" loading="eager" />

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <h2 className="text-xl font-semibold text-foreground">O problema: atender bem e não saber quanto sobra</h2>

          <p>Dentistas, fisioterapeutas, médicos, psicólogos e nutricionistas autônomos passam anos estudando a parte clínica, e quase nada sobre dinheiro. O resultado é conhecido: agenda cheia, conta apertada, imposto pago com atraso e a sensação de trabalhar muito para pouco.</p>

          <p>A boa notícia é que organizar as finanças do consultório não exige planilhas complicadas. Exige três hábitos: registrar tudo o que entra e sai, separar o imposto todo mês e conferir se o preço da consulta cobre os custos.</p>

          <h2 className="text-xl font-semibold text-foreground">O que é uma mentora financeira com IA</h2>

          <p>Na SalbCare, a mentora financeira é uma assistente com inteligência artificial que conhece os números do seu consultório. Em vez de dicas genéricas, ela responde com base no que você realmente recebeu e gastou.</p>

          <ul className="list-disc pl-6 space-y-2">
            <li>"Quanto devo guardar de imposto este mês?"</li>
            <li>"Meu preço de consulta cobre meus custos?"</li>
            <li>"Quanto preciso atender para pagar as contas fixas?"</li>
            <li>"Estou conseguindo montar minha reserva de emergência?"</li>
          </ul>

          <p>Ela também avisa quando algo merece atenção, como um mês com receita abaixo do normal ou despesas crescendo mais rápido que os recebimentos.</p>

          <h2 className="text-xl font-semibold text-foreground">Passo 1: registre cada recebimento</h2>

          <p>Cada consulta paga entra no financeiro com valor, forma de pagamento e paciente. Como a agenda e o financeiro ficam juntos, você não precisa digitar duas vezes.</p>

          <h2 className="text-xl font-semibold text-foreground">Passo 2: separe o imposto todo mês</h2>

          <p>Quem recebe de pacientes pessoa física precisa recolher o Carnê-Leão mensalmente. Quem tem CNPJ paga pelo Simples Nacional e ISS. A SalbCare estima esses valores a partir dos seus recebimentos, para o imposto nunca virar surpresa. Se está pensando em abrir empresa, leia o guia sobre <Link to="/journal/como-abrir-cnpj-medico" className="text-primary hover:underline">como abrir CNPJ</Link>.</p>

          <h2 className="text-xl font-semibold text-foreground">Passo 3: confira o preço da sua consulta</h2>

          <p>Some aluguel, internet, materiais, sistemas e contador, e divida pelo número de atendimentos do mês. Esse é o mínimo para não ter prejuízo. A calculadora de <Link to="/journal/preco-minimo-consulta" className="text-primary hover:underline">preço mínimo da consulta</Link> faz a conta para você.</p>

          <h2 className="text-xl font-semibold text-foreground">Passo 4: monte uma reserva</h2>

          <p>Para autônomos, o recomendado é ter de 6 a 12 meses de despesas fixas guardados. A mentora mostra quanto falta e quanto separar por mês para chegar lá.</p>

          <h2 className="text-xl font-semibold text-foreground">Tudo organizado em um só lugar</h2>

          <p>Agenda, pacientes, <Link to="/journal/prontuario-eletronico" className="text-primary hover:underline">prontuário eletrônico</Link>, financeiro, impostos e mentora financeira ficam no mesmo aplicativo, no celular. Sem comissão por consulta: o que você cobra é seu.</p>

          <p><strong>Comece hoje:</strong> crie sua conta gratuita sem cartão. Para experimentar o Pro, escolha um plano e informe o cartão: o teste dura 7 dias, com cobrança após esse período se você não cancelar antes. Confira os valores atuais na página de planos.</p>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row gap-3">
          <Button asChild className="gradient-primary font-semibold gap-2">
            <Link to="/cadastro">
              Criar conta gratuita <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/planos">Ver planos</Link>
          </Button>
        </div>

        <RelatedPosts currentSlug={SLUG} preferSlugs={["gestao-financeira-profissional-saude", "preco-minimo-consulta", "prontuario-eletronico"]} />
      </div>
    </article>
  </>
);

export default BlogMentoraFinanceira;
