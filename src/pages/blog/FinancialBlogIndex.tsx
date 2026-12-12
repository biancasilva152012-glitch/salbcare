import { useState } from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/content/financialBlog';
import { FinancialBlogHeader, FinancialBlogFooter, FinancialPostCard } from '@/components/blog/FinancialBlogShared';

export default function FinancialBlogIndex() {
  const [category, setCategory] = useState<string>('Todos');
  const posts = category === 'Todos' ? BLOG_POSTS : BLOG_POSTS.filter(post => post.category === category);
  return <div className="financial-blog min-h-screen"><SEOHead title="Blog SalbCare | Reserva de emergência e organização financeira" description="Guias para profissionais de saúde sobre reserva de emergência, assessoria financeira e gestão do consultório. Comece pelo diagnóstico gratuito." canonical="/blog" jsonLd={{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog SalbCare', url: 'https://salbcare.com/blog', inLanguage: 'pt-BR', blogPost: BLOG_POSTS.map(post => ({ '@type': 'BlogPosting', headline: post.title, datePublished: post.date, url: `https://salbcare.com/blog/${post.slug}` })) }} /><FinancialBlogHeader /><main className="fb-wrap fb-list"><header className="fb-intro"><p className="fb-eyebrow">Blog SalbCare</p><h1>Mais clareza para o seu dinheiro. Mais leveza para a sua rotina.</h1><p className="fb-description">Reserva de emergência, organização financeira e gestão do consultório. Um passo de cada vez, ao longo da sua trajetória na saúde.</p></header><nav className="fb-categories" aria-label="Categorias do blog">{['Todos', ...BLOG_CATEGORIES].map(item => <Button className="fb-filter" key={item} variant={category === item ? 'default' : 'ghost'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}</nav><div className="fb-grid">{posts.map(post => <FinancialPostCard key={post.slug} post={post} />)}</div></main><FinancialBlogFooter /></div>;
}
