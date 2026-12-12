import catalog from './financial-blog.json';
import workspace from '@/assets/editorial/desk_workspace.jpg';
import finance from '@/assets/blog/gestao-financeira.jpg';
import clinic from '@/assets/blog/prontuario-dentista.jpg';

export const BLOG_CATEGORIES = ['Reserva de emergência', 'Assessor financeiro', 'Gestão do consultório'] as const;
export const DIAGNOSTIC_NOTICE = 'O diagnóstico é uma simulação educativa. Os valores são estimativas e não substituem orientação profissional.';
export const BLOG_POSTS = [...catalog].sort((a, b) => b.date.localeCompare(a.date));
export type FinancialBlogPost = (typeof BLOG_POSTS)[number];
export function blogCover(post: FinancialBlogPost) {
  return ({ workspace, finance, clinic } as Record<string, string>)[post.image] ?? workspace;
}
export function blogReadTime(post: FinancialBlogPost) {
  const text = [post.title, ...post.sections.flatMap(section => [section.title, ...section.paragraphs])].join(' ');
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}
export function blogDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}
