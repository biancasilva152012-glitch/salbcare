# SalbCare: diagnóstico gratuito dentro da plataforma

## Resultado esperado
Ao concluir o diagnóstico, a pessoa chega automaticamente a **/diagnostico/resultado**, com seus próprios resultados no visual da plataforma. Não baixa PDF e não precisa se cadastrar para consultar esse resultado. As demais áreas convidam ao cadastro.

## 1. Landing anterior
- Restaurar a página `/` conforme as imagens enviadas, preservando fotos, cores, títulos, planos, perguntas frequentes, rodapé e selos das lojas.
- Manter a chamada de reserva de emergência nas posições da referência.
- Remover apenas a seção **Do blog** da home. O blog continua em `/blog`, com acesso pelo menu.
- Não recriar o site, alterar preços ou modificar pagamentos.

## 2. Diagnóstico e resultado
- Manter `/diagnostico` e `/financeiro` em português e sem login.
- Retirar o botão de download e a geração de PDF deste fluxo.
- Encaminhar a conclusão diretamente para `/diagnostico/resultado`.
- Mostrar reserva necessária, valor guardado, quanto falta, capacidade mensal, prioridades e gráficos usando os cálculos existentes.
- Preservar respostas no navegador, inclusive após recarregar. Se não houver dados, oferecer iniciar o diagnóstico, sem resultados fictícios.
- Incluir aviso de privacidade claro: respostas financeiras não são enviadas aos serviços de medição de tráfego.
- A página de resultado pessoal não será indexada por buscadores.

## 3. Experiência gratuita e cadastro
- Liberar sem conta somente o diagnóstico e o resultado no percurso principal da plataforma.
- Apresentar os demais módulos no menu com cadeado. Cada clique abre um convite ao cadastro com uma explicação breve daquele módulo.
- Incluir **Conhecer a plataforma**, com um tour curto de financeiro, mentora, agenda e pacientes, sem abrir registros ou liberar ferramentas protegidas.
- O cadastro mantém o caminho de volta ao resultado e os parâmetros de origem permitidos, sem colocar valores financeiros no endereço.
- Verificar os controles existentes das áreas pagas. Corrigir somente lacunas relacionadas a esse acesso, sem ampliar permissões nem modificar outros problemas de segurança.
- Após o cadastro, salvar as respostas na conta, com acesso exclusivo do titular, sem pedir novamente os dados. A escolha foi confirmada pela usuária.
- Antes do cadastro, manter as respostas no navegador. Após entrar na conta, permitir recuperar o diagnóstico em outros dispositivos, sem sobrescrever um diagnóstico existente silenciosamente.

## 4. Blog para profissionais com renda variável
- Reutilizar `/blog` e o modelo `/blog/:slug` existentes, mantendo os artigos atuais e `/journal`.
- Completar cinco conteúdos iniciais, aproveitando os temas já presentes para evitar duplicação:
  1. Reserva de emergência com renda variável.
  2. Como definir o próprio salário.
  3. Como separar conta pessoal e profissional.
  4. Como organizar impostos como autônomo.
  5. Quanto separar para investir quando a renda oscila.
- Autoria Bianca, linguagem acolhedora, sem travessões, sem indicação de investimentos específicos ou promessa de rentabilidade.
- Cada artigo terá título, descrição, endereço próprio, um H1, dados estruturados Article, informações para compartilhamento e botão **Fazer meu diagnóstico gratuito**.
- Estender a pré-renderização existente para entregar o texto dos artigos no HTML, não apenas as metatags. Atualizar o mapa do site sem inventar datas de modificação.
- Preservar somente UTMs permitidos nos links de diagnóstico e cadastro.

## 5. Verificação
- Testes pequenos para destino da conclusão, áreas restritas sem conta, preservação local e UTMs.
- Conferência real em 375px e 390px: preencher diagnóstico, concluir, ver resultado, recarregar, abrir convite de módulo e chegar ao cadastro.
- Conferir home sem seção de artigos, lista do blog e cinco temas com seus respectivos links.
- Validar conteúdo pré-renderizado e segurança do acesso, sem tratar metatags isoladas como prova de indexação no Google.

## Arquivos envolvidos
**Fluxo e acesso**
- `src/pages/Financeiro/index.tsx`
- `src/pages/Financeiro/financeiro.css`
- Novo `src/pages/Financeiro/Resultado.tsx`
- Novo componente de menu e tour em `src/components/financeiro/`
- `src/App.tsx`
- `src/lib/guestRouteAccess.ts`
- `src/lib/__tests__/guestRouteAccess.test.ts`
- Novos testes do percurso em `src/pages/Financeiro/__tests__/`
- `src/components/GuestDataSyncRedirector.tsx`, somente se necessário preservar o retorno após cadastro

**Landing e blog**
- `src/pages/Pro.tsx`
- `src/content/financial-blog.json`
- `src/pages/blog/FinancialBlogIndex.tsx`
- `src/pages/blog/FinancialBlogArticle.tsx`
- `src/components/blog/FinancialBlogShared.tsx`
- `src/components/blog/FinancialBlog.css`, somente para ajustes necessários no celular
- `scripts/seo-routes.mjs`
- `scripts/prerender-routes.mjs`
- `scripts/generate-sitemap.mjs`
- `scripts/check-rendered-seo.mjs`
- `public/sitemap.xml` e `public/robots.txt`, apenas nos pontos ligados ao blog e ao resultado

**Registro do trabalho**
- `roadmap.md` e `AGENTS.md`
- Nova migração para armazenamento do diagnóstico com acesso exclusivo do titular, após conferir as estruturas existentes.
- Novo serviço de salvamento e recuperação do diagnóstico e testes de acesso do titular, bloqueio de terceiros e preservação dos dados após cadastro.

## Limites
Não lançar anúncios, publicar automaticamente, refazer a identidade visual, mudar Stripe, alterar as fórmulas financeiras, liberar registros de outros usuários ou corrigir problemas não relacionados a este pedido.
