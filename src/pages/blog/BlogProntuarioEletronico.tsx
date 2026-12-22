import SEOHead from "@/components/SEOHead";
import blogImage from "@/assets/blog/prontuario-dentista.jpg";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { buildBlogPostingSchema, buildBreadcrumbSchema } from "@/components/blog/blogSchema";

const SLUG = "prontuario-eletronico";
const TITLE = "Prontuário Eletrônico: O Que É, O Que a Lei Exige e Como Escolher";

const BlogProntuarioEletronico = () => (
  <>
    <SEOHead
      title="Prontuário Eletrônico: o que é, lei e como escolher | SalbCare"
      description="Guia do prontuário eletrônico para profissionais de saúde autônomos: o que é, o que a lei exige (Lei 13.787 e LGPD) e como escolher o sistema certo."
      canonical={`/journal/${SLUG}`}
      ogType="article"
      ogImage={`https://salbcare.com${blogImage}`}
      keywords={["prontuario eletronico", "prontuário eletrônico do paciente", "o que é prontuário eletrônico", "prontuário eletrônico lei"]}
      publishedTime="2026-11-30"
      modifiedTime="2026-11-30"
      jsonLd={[
        buildBlogPostingSchema({
          slug: SLUG, headline: TITLE,
          description: "Guia do prontuário eletrônico para profissionais de saúde autônomos: o que é, o que a lei exige (Lei 13.787 e LGPD) e como escolher o sistema certo.",
          image: blogImage, datePublished: "2026-11-30", dateModified: "2026-11-30",
          category: "Prontuário", keywords: ["prontuario eletronico", "prontuário eletrônico do paciente", "o que é prontuário eletrônico"],
        }),
        buildBreadcrumbSchema(TITLE, SLUG),
      ]}
    />
    <article className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
        <BlogBreadcrumb articleTitle="Prontuário Eletrônico" />

        <header className="space-y-3">
          <p className="text-xs text-primary font-semibold uppercase tracking-wider">Prontuário</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
            Prontuário Eletrônico: O Que É, O Que a Lei Exige e Como Escolher
          </h1>
          <p className="text-muted-foreground text-base">
            Guia do prontuário eletrônico para profissionais de saúde autônomos: o que é, o que a lei exige (Lei 13.787 e LGPD) e como escolher o sistema certo.
          </p>
          <time className="text-xs text-muted-foreground" dateTime="2026-11-30">30 de novembro de 2026</time>
        </header>

        <img src={blogImage} alt="Profissional de saúde consultando prontuário eletrônico em tablet" width={1200} height={672} className="rounded-xl w-full object-cover" loading="eager" />

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <h2 className="text-xl font-semibold text-foreground">O que é prontuário eletrônico</h2>

          <p>O prontuário eletrônico do paciente (PEP) é o registro digital de tudo o que acontece no atendimento: dados pessoais, anamnese, queixas, exames, diagnósticos, procedimentos, evolução e documentos assinados. Ele substitui as fichas de papel e fica disponível em qualquer lugar, com segurança e sem risco de perder folhas.</p>

          <p>Para o profissional autônomo, o prontuário não é só uma obrigação. É a memória do consultório: mostra o histórico de cada paciente, evita retrabalho e dá segurança em caso de questionamento ético ou judicial.</p>

          <h2 className="text-xl font-semibold text-foreground">O que a lei exige</h2>

          <p>As regras gerais valem para médicos, dentistas, fisioterapeutas, psicólogos e nutricionistas. Cada conselho profissional tem normas próprias, e vale sempre consultar a do seu conselho.</p>

          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Lei 13.787/2018:</strong> autoriza a digitalização e o uso de prontuários em meio eletrônico e define a guarda mínima de 20 anos a partir do último registro.</li>
            <li><strong>LGPD (Lei 13.709/2018):</strong> dados de saúde são dados sensíveis. O consultório precisa guardá-los com segurança, limitar quem tem acesso e explicar ao paciente como as informações são usadas.</li>
            <li><strong>Sigilo profissional:</strong> os códigos de ética dos conselhos exigem que só o profissional e a equipe autorizada acessem o prontuário.</li>
            <li><strong>Conteúdo mínimo:</strong> identificação do paciente, data de cada atendimento, anamnese, conduta, evolução e identificação do profissional responsável com número do conselho.</li>
            <li><strong>Consentimento:</strong> procedimentos com riscos devem ter termo de consentimento assinado pelo paciente e guardado junto ao prontuário.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Como escolher um prontuário eletrônico</h2>

          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Segurança e LGPD:</strong> acesso protegido por senha, cada profissional vê apenas os próprios pacientes e os dados ficam em servidores seguros.</li>
            <li><strong>Facilidade no celular:</strong> você deve conseguir registrar uma evolução em poucos toques, entre um atendimento e outro.</li>
            <li><strong>Histórico completo:</strong> anamnese, evoluções e documentos de cada paciente em uma única tela.</li>
            <li><strong>Termo de consentimento digital:</strong> o paciente assina na tela e o termo vira PDF guardado no prontuário.</li>
            <li><strong>Integração com agenda e financeiro:</strong> o prontuário rende muito mais quando conversa com a agenda e com o controle de recebimentos.</li>
            <li><strong>Preço justo e sem comissão:</strong> desconfie de sistemas que cobram percentual sobre as suas consultas.</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground">Prontuário e finanças no mesmo lugar</h2>

          <p>Quem atende por conta própria costuma separar tudo: o prontuário num sistema, a agenda no celular e o dinheiro numa planilha. No fim do mês ninguém sabe quanto entrou, quanto guardar para o imposto ou se o preço da consulta está cobrindo os custos.</p>

          <p>Na SalbCare, prontuário, agenda e financeiro ficam juntos, e uma mentora financeira com inteligência artificial lê os seus números reais para dizer quanto separar de imposto, qual é o seu <Link to="/journal/preco-minimo-consulta" className="text-primary hover:underline">preço mínimo por consulta</Link> e onde o dinheiro está escapando. Veja mais no guia de <Link to="/journal/gestao-financeira-profissional-saude" className="text-primary hover:underline">gestão financeira para profissionais de saúde</Link>.</p>

          <h2 className="text-xl font-semibold text-foreground">Perguntas frequentes</h2>

          <p><strong>Prontuário em papel ainda vale?</strong> Sim, mas a guarda física por 20 anos é trabalhosa e arriscada. O eletrônico facilita a organização e a busca.</p>

          <p><strong>Posso usar planilha como prontuário?</strong> Não é recomendado: planilhas não controlam acesso, não registram quem alterou o quê e dificultam cumprir a LGPD.</p>

          <p><strong>Quanto custa?</strong> Confira os valores atuais na página de planos. O teste do Pro dura 7 dias e exige cartão, com cobrança após esse período se você não cancelar antes. Criar uma conta gratuita não exige cartão.</p>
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

        <RelatedPosts currentSlug={SLUG} preferSlugs={["prontuario-digital-dentista", "gestao-financeira-profissional-saude", "organizacao-financeira-mentora"]} />
      </div>
    </article>
  </>
);

export default BlogProntuarioEletronico;
