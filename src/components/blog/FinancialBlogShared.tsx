import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useFunnelAttribution } from '@/hooks/useFunnelAttribution';
import { BLOG_POSTS, DIAGNOSTIC_NOTICE, blogCover, blogDate, blogReadTime, type FinancialBlogPost } from '@/content/financialBlog';
import './FinancialBlog.css';

export function FinancialBlogHeader() {
  const link = useFunnelAttribution();
  return <><Helmet><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&display=swap" /></Helmet><header className="fb-header"><div className="fb-wrap fb-header-inner"><Link to={link('/')} className="fb-brand" aria-label="SalbCare, início">SalbCare</Link><nav className="fb-navigation" aria-label="Menu principal"><Link to={link('/diagnostico')}>Diagnóstico gratuito</Link><Link to={link('/blog')} aria-current="page">Blog</Link><Link to={link('/login')}>Entrar</Link></nav></div></header></>;
}
export function FinancialBlogFooter() {
  const link = useFunnelAttribution();
  return <footer className="fb-wrap fb-footer"><span>© {new Date().getFullYear()} SalbCare</span><Link to={link('/blog')}>Blog</Link><Link to={link('/privacy')}>Privacidade</Link><Link to={link('/contact')}>Contato</Link></footer>;
}
export function FinancialPostCard({ post }: { post: FinancialBlogPost }) {
  const link = useFunnelAttribution();
  return <article className="fb-card"><Link to={link(`/blog/${post.slug}`)}><div className="fb-card-image"><img src={blogCover(post)} alt={`Rotina de organização profissional: ${post.title}`} width={600} height={375} loading="lazy" /></div><p className="fb-card-category">{post.category}</p><h3>{post.title}</h3><p className="fb-card-description">{post.description}</p><div className="fb-meta"><time dateTime={post.date}>{blogDate(post.date)}</time><span>{blogReadTime(post)} min de leitura</span></div><span className="fb-read-link">Ler artigo completo</span></Link></article>;
}
export function DiagnosticCallout() {
  const link = useFunnelAttribution();
  return <aside className="fb-cta"><h2>Seu próximo passo: entender e organizar</h2><p className="fb-notice">Veja sua reserva estimada sem conta e sem cartão. Para continuar organizando a rotina, crie sua conta gratuita, dentro dos limites do plano.</p><Button asChild className="fb-button"><Link to={link('/diagnostico')}>Fazer diagnóstico gratuito</Link></Button><Button asChild variant="outline" className="fb-button ml-0 mt-3 sm:ml-3 sm:mt-0"><Link to={link('/cadastro?next=%2Fprimeiros-passos')}>Criar conta gratuita</Link></Button><p className="fb-notice">O teste Pro é opcional: 7 dias com cartão, com cobrança após o teste se você não cancelar antes.</p><p className="fb-notice">{DIAGNOSTIC_NOTICE}</p></aside>;
}
export function HomeBlogSection() {
  const link = useFunnelAttribution();
  return <section className="home-editorial-band" aria-labelledby="home-blog-heading"><div className="fb-wrap"><div className="fb-section-heading"><h2 id="home-blog-heading">Do blog</h2><Link className="fb-home-link" to={link('/blog')}>Todos os artigos</Link></div><div className="fb-grid">{BLOG_POSTS.slice(0, 3).map(post => <FinancialPostCard key={post.slug} post={post} />)}</div></div></section>;
}
export function HomeDiagnosticExample() {
  return <section className="home-editorial-band"><div className="fb-wrap home-example-layout"><div><p className="fb-eyebrow">Seu primeiro passo</p><h2>Um retrato da reserva que você quer construir.</h2><p className="fb-description">Veja quanto já está separado, o que ainda falta e um esforço mensal estimado. O resultado usa os dados que você informa.</p></div><aside className="home-example-result" aria-label="Exemplo fictício de diagnóstico"><p className="fb-eyebrow">Exemplo fictício</p><dl><div><dt>Reserva ideal</dt><dd>R$ 25.000</dd></div><div><dt>Já tem guardado</dt><dd>R$ 7.500</dd></div><div><dt>Quanto falta</dt><dd>R$ 17.500</dd></div><div><dt>Em 12 meses</dt><dd>≈ R$ 1.460/mês</dd></div></dl><p className="fb-notice">Exemplo fictício, com valores arredondados e sem considerar rendimentos.</p><p className="fb-notice">{DIAGNOSTIC_NOTICE}</p></aside></div></section>;
}
export function HomeFounderSection() {
  return <section className="home-editorial-band"><div className="fb-wrap"><div className="home-founder"><p className="fb-eyebrow">De profissional para profissional</p><h2>Uma marca que acompanha a sua trajetória.</h2><p>Bianca criou a SalbCare a partir do desafio de organizar as finanças e a rotina do consultório. A proposta é acompanhar quem trabalha na saúde, do começo da carreira à consolidação profissional.</p><p className="founder-name">Bianca, dentista e fundadora da SalbCare</p></div>{/* Dois espaços de depoimentos ficam reservados, sem conteúdo público até o envio e a autorização dos profissionais. */}<div hidden data-testimonial-slots="2" /></div></section>;
}
