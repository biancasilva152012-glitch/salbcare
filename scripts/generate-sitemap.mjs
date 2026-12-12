#!/usr/bin/env node
// Generates public/sitemap.xml from the SEO route manifest.
// Runs on predev and prebuild; safe to run offline (no network calls).
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, SITE } from "./seo-routes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "..", "public", "sitemap.xml");

// Public pages that are not prerendered but should still be discoverable.
const BLOG_POSTS = JSON.parse(readFileSync(resolve(__dirname, "..", "src/content/financial-blog.json"), "utf8"));
const EXTRA = [
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  ...BLOG_POSTS.map(post => ({ path: `/blog/${post.slug}`, changefreq: "monthly", priority: "0.7" })),
  { path: "/financeiro", changefreq: "monthly", priority: "0.8" },
  { path: "/cadastro", changefreq: "monthly", priority: "0.8" },
  { path: "/login", changefreq: "yearly", priority: "0.3" },
  { path: "/academy", changefreq: "monthly", priority: "0.7" },
  { path: "/experimente", changefreq: "monthly", priority: "0.7" },
  ...[
    "prontuario-eletronico", "organizacao-financeira-mentora",
    "agenda-medica-digital", "como-abrir-cnpj-medico", "consulta-online-psicologo",
    "gestao-financeira-profissional-saude", "nutricionista-online", "preco-minimo-consulta",
    "prontuario-digital-dentista", "receituario-digital", "teleconsulta-medica",
  ].map((s) => ({ path: `/journal/${s}`, changefreq: "monthly", priority: "0.6" })),
];
const ALL = [...ROUTES, ...EXTRA.filter((e) => !ROUTES.some((r) => r.path === e.path))];

const urls = ALL.map((r) =>
  [
    "  <url>",
    `    <loc>${SITE}${r.path === "/" ? "/" : r.path}</loc>`,
    r.changefreq ? `    <changefreq>${r.changefreq}</changefreq>` : null,
    r.priority ? `    <priority>${r.priority}</priority>` : null,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n"),
).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(OUT, xml);
console.log(`sitemap.xml written (${ALL.length} entries)`);
