// Shared SEO manifest. One source of truth for prerender + validation + sitemap.
// Keep these in sync with the Helmet/SEOHead values in the corresponding page components.

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export const SITE = "https://salbcare.com";
export const DEFAULT_OG_IMAGE = `${SITE}/og-image.png`;

const BLOG_POSTS = JSON.parse(
  readFileSync(resolve(__dirname, "..", "src/content/financial-blog.json"), "utf8"),
);

const DIAGNOSTIC_NOTICE =
  "O diagnóstico é uma simulação educativa. Os valores são estimativas e não substituem orientação profissional.";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBlogDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

// Static text served inside #root. createRoot() replaces it when the React app
// boots, so people see the application and crawlers without JavaScript still
// read the article itself.
function blogArticleBody(post) {
  const sections = post.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join("")}</section>`,
    )
    .join("");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "pt-BR",
    articleSection: post.category,
    author: { "@type": "Person", name: "Bianca", jobTitle: "Dentista e fundadora da SalbCare" },
    publisher: { "@type": "Organization", name: "SalbCare", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/blog/${post.slug}` },
  });
  return (
    `<div id="seo-prerender"><nav aria-label="Você está em"><a href="${SITE}/">Início</a> / ` +
    `<a href="${SITE}/blog">Blog</a> / <span>${escapeHtml(post.category)}</span></nav>` +
    `<p>${escapeHtml(post.category)}</p><h1>${escapeHtml(post.title)}</h1>` +
    `<p>${escapeHtml(post.description)}</p>` +
    `<p>Por Bianca, dentista e fundadora da SalbCare</p>` +
    `<time datetime="${escapeHtml(post.date)}">${escapeHtml(formatBlogDate(post.date))}</time>` +
    `${sections}<p>Para visualizar sua situação, <a href="${SITE}/diagnostico">faça o diagnóstico gratuito de reserva de emergência</a>.</p>` +
    `<p>Para continuar organizando a rotina, <a href="${SITE}/cadastro?next=%2Fprimeiros-passos">crie sua conta gratuita</a>, sem cartão e dentro dos limites do plano. O teste Pro é opcional: sete dias com cartão e cobrança após o teste se não houver cancelamento.</p>` +
    `<p>${escapeHtml(DIAGNOSTIC_NOTICE)}</p></div>` +
    `<script type="application/ld+json">${jsonLd}</script>`
  );
}

function blogIndexBody() {
  const items = BLOG_POSTS.map(
    (post) =>
      `<article><h2><a href="${SITE}/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></h2>` +
      `<p>${escapeHtml(post.description)}</p>` +
      `<p>${escapeHtml(post.category)} · ${escapeHtml(formatBlogDate(post.date))}</p></article>`,
  ).join("");
  return (
    `<div id="seo-prerender"><h1>Blog SalbCare</h1>` +
    `<p>Guias de organização financeira para profissionais de saúde com renda variável.</p>` +
    `${items}<p>${escapeHtml(DIAGNOSTIC_NOTICE)}</p></div>`
  );
}

const BLOG_ROUTES = [
  {
    path: "/blog",
    title: "Blog SalbCare | Organização financeira para profissionais de saúde",
    description:
      "Guias sobre reserva de emergência, salário próprio, impostos e organização do consultório para profissionais de saúde com renda variável.",
    canonical: `${SITE}/blog`,
    ogUrl: `${SITE}/blog`,
    changefreq: "weekly",
    priority: "0.8",
    bodyHtml: blogIndexBody(),
  },
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    title: `${post.title} | SalbCare`,
    description: post.description,
    canonical: `${SITE}/blog/${post.slug}`,
    ogUrl: `${SITE}/blog/${post.slug}`,
    changefreq: "monthly",
    priority: "0.7",
    bodyHtml: blogArticleBody(post),
  })),
];

/**
 * Each route:
 *   path        — URL path served by react-router
 *   title       — <title> + og:title + twitter:title
 *   description — meta description + og:description + twitter:description
 *   canonical   — absolute URL written into <link rel="canonical">
 *   ogUrl       — absolute URL written into <meta property="og:url">
 *   ogImage     — absolute URL (defaults to DEFAULT_OG_IMAGE)
 *   locale      — og:locale (defaults to "pt_BR")
 *   htmlLang    — <html lang="..."> (defaults to "pt-BR")
 *   changefreq  — sitemap hint
 *   priority    — sitemap hint (0.0–1.0)
 */
export const ROUTES = [
  {
    path: "/",
    title: "SalbCare | Gestao de consultorio para dentistas e fisioterapeutas",
    description:
      "Software de gestao para consultorio: agenda, pacientes, financeiro e sua propria pagina de agendamento. Modulo internacional opcional em PT, EN e ES.",
    canonical: `${SITE}/`,
    ogUrl: `${SITE}/`,
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/about",
    title: "Sobre a SalbCare | Saúde sem fronteiras",
    description:
      "Conheça a SalbCare: a plataforma que conecta profissionais de saúde brasileiros a pacientes locais e internacionais. Nossa missão, valores e equipe.",
    canonical: `${SITE}/about`,
    ogUrl: `${SITE}/about`,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/contact",
    title: "Contato | SalbCare",
    description:
      "Fale com a equipe SalbCare por e-mail ou WhatsApp. Suporte para profissionais de saúde, pacientes e parceiros em todo o Brasil.",
    canonical: `${SITE}/contact`,
    ogUrl: `${SITE}/contact`,
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/precos",
    title: "Planos e Preços | SalbCare",
    description:
      "Compare os planos Grátis e Essencial da SalbCare. Gerencie sua prática de saúde a partir de R$0/mês. Sem comissão sobre consultas.",
    canonical: `${SITE}/precos`,
    ogUrl: `${SITE}/precos`,
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/pro",
    title: "SalbCare Pro | Gestao de consultorio para dentistas e fisioterapeutas",
    description:
      "Agenda, pacientes, financeiro e sua propria pagina de agendamento em um so lugar. Software de gestao para consultorio autonomo, a partir de R$99 por mes.",
    canonical: `${SITE}/pro`,
    ogUrl: `${SITE}/pro`,
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    path: "/diagnostico",
    title: "Diagnóstico Financeiro Gratuito para Profissionais de Saúde | SalbCare",
    description:
      "Descubra sua reserva de emergência e quanto guardar por mês em cerca de 3 minutos. Gratuito, sem login ou cadastro.",
    canonical: `${SITE}/diagnostico`,
    ogUrl: `${SITE}/diagnostico`,
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    path: "/parcerias",
    title: "Parcerias para Farmácias e Laboratórios | SalbCare",
    description:
      "Conecte sua farmácia ou laboratório ao ecossistema SalbCare. Receba receitas digitais e pedidos de exame de médicos verificados. 60 dias grátis.",
    canonical: `${SITE}/parcerias`,
    ogUrl: `${SITE}/parcerias`,
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/bio",
    title: "SalbCare | Gestao de consultorio",
    description:
      "Software de gestao para dentistas e fisioterapeutas autonomos: agenda, pacientes, financeiro e pagina de agendamento propria.",
    canonical: `${SITE}/bio`,
    ogUrl: `${SITE}/bio`,
    locale: "en_US",
    htmlLang: "en",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/journal",
    title: "Blog SalbCare | Conteúdo para Profissionais de Saúde",
    description:
      "Artigos sobre gestão de clínica, agenda médica, prontuário digital, teleconsulta, finanças e marketing para profissionais de saúde no Brasil.",
    canonical: `${SITE}/journal`,
    ogUrl: `${SITE}/journal`,
    changefreq: "daily",
    priority: "0.8",
  },
  {
    path: "/terms",
    title: "Termos de Uso | SalbCare",
    description:
      "Termos de uso da plataforma SalbCare para profissionais de saúde e pacientes. Direitos, deveres e regras de utilização do serviço.",
    canonical: `${SITE}/terms`,
    ogUrl: `${SITE}/terms`,
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/privacy",
    title: "Política de Privacidade | SalbCare",
    description:
      "Política de privacidade da plataforma SalbCare. Saiba como protegemos seus dados pessoais e informações de saúde, em conformidade com a LGPD.",
    canonical: `${SITE}/privacy`,
    ogUrl: `${SITE}/privacy`,
    changefreq: "yearly",
    priority: "0.3",
  },
  ...BLOG_ROUTES,
].map((r) => ({
  ogImage: DEFAULT_OG_IMAGE,
  locale: "pt_BR",
  htmlLang: "pt-BR",
  ...r,
}));
