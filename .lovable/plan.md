# Diagnóstico, mentora com IA e novo preço do Essencial

## 1. Página inicial no celular
- Corrigir o cabeçalho para mostrar somente logo, Entrar e menu hambúrguer no celular. O menu terá Blog, Ver planos e Criar conta grátis.
- Centralizar título, texto, botões e rodapé da área inicial, com margem lateral de 20px, fontes fluidas e botões de largura total com pelo menos 48px de altura.
- Preservar a identidade visual, as fontes, as cores e o layout do computador.
- Eliminar sobreposição e rolagem horizontal em 320, 360, 375, 390, 412 e 430px, incluindo uma conferência com navegador identificado como Instagram.

## 2. Resultado dentro da plataforma
- Fazer a conclusão do formulário salvar as respostas no dispositivo e abrir `/app/diagnostico`, sem exigir login e sem mostrar o resultado abaixo do formulário.
- Apresentar o resultado com o layout interno da SalbCare, mantendo isolados os demais dados e módulos da conta.
- Manter `/diagnostico/resultado` como caminho de compatibilidade para links e respostas já salvos, encaminhando para o novo endereço.
- Reutilizar a importação após autenticação validada para vincular o diagnóstico somente à conta do titular, sem pedir as respostas novamente e sem sobrescrever respostas anteriores sem escolha explícita.
- Manter `/diagnostico` indexável e o resultado pessoal em `/app/diagnostico` fora da indexação.

## 3. Cálculo do direcionamento mensal
- Calcular 70% da sobra financeira positiva como valor mensal sugerido, preservando 30% para imprevistos.
- Recalcular cada prazo como o valor que falta dividido pelo direcionamento mensal, arredondado para cima.
- Exibir a orientação: "Guarde 70% da sua sobra e mantenha 30% para imprevistos do mês."
- Com sobra zero ou negativa, ocultar valor e prazo e orientar a revisão de custos com a mentora.
- Adicionar testes com sobra de R$ 1.000 e direcionamento de R$ 700, falta de R$ 24.000 e prazo de 35 meses, além dos casos sem sobra positiva.

## 4. Convite da mentora após o resultado
- Criar um card com a chamada "Sua mentora financeira está pronta para analisar seu diagnóstico. Vamos montar seu plano?" para não afirmar uma análise que ainda não ocorreu.
- Mostrar três perguntas sugeridas sobre reserva, organização da sobra e revisão de custos.
- Para visitantes, encaminhar a pergunta escolhida pelo cadastro e pelo teste de 7 dias com cartão ou assinatura. Para quem já tem acesso, abrir o chat diretamente.
- Após autenticação e confirmação do acesso, abrir `/dashboard/mentoria` com a pergunta escolhida e usar o diagnóstico salvo na conta como contexto da conversa.
- Buscar o diagnóstico no servidor pelo usuário autenticado, sem confiar em valores financeiros enviados pelo navegador e sem enviar esses valores aos serviços de medição de tráfego.
- Manter as orientações educativas, sem recomendação individualizada de ativos nem promessa de rendimento.

## 5. Essencial a R$ 49 e limite da mentora
- Preparar o Essencial a R$ 49 por mês somente para novos assinantes. Não alterar assinaturas existentes nem o preço antigo no Stripe.
- Avisar Bianca imediatamente antes de criar o novo preço no Stripe. Atualizar os textos das telas somente em conjunto com o checkout, para não anunciar um valor diferente do cobrado.
- Manter o teste de 7 dias com cartão e o aviso de cobrança após o teste se não houver cancelamento.
- Reutilizar o chat e a função `mentoria-chat` existentes.
- Permitir até 50 perguntas por mês no Essencial e durante o teste. Manter as 5 mensagens mensais atuais do plano gratuito.
- Validar no servidor o usuário, o acesso ativo ou em teste e a contagem do mês antes de chamar a IA. Mostrar no chat o limite e uma orientação clara ao atingi-lo.
- Reconhecer no checkout e na confirmação do Stripe tanto o novo preço quanto os preços atuais e legados, preservando as assinaturas existentes.

## 6. Conferência
- Adicionar ou atualizar testes para cálculo, rotas, compatibilidade do endereço antigo, convite, contexto do diagnóstico, preços e limite mensal.
- Testar no celular o percurso completo: página inicial, diagnóstico, resultado, escolha da pergunta, cadastro, ativação do acesso e abertura do chat.
- Conferir as seis larguras solicitadas, ausência de rolagem horizontal, menu, botões, recarga e recuperação das respostas.
- Usar dados fictícios e simulação das respostas do servidor nos testes de interface. Não criar cobrança real durante a conferência.
- A ativação da função e a conferência do checkout real dependem da disponibilidade do Lovable Cloud. Qualquer bloqueio será informado sem declarar o fluxo real como concluído.

## Detalhes técnicos
- Atualizar o caminho compartilhado do resultado e todas as referências de cadastro, login e sincronização na mesma alteração.
- Reutilizar `financial_diagnostics` para o diagnóstico do titular e `mentorship_messages` para a contagem mensal, sem criar uma segunda fonte de dados.
- Manter a lista compartilhada de preços do checkout e do webhook como única referência para preços novos, atuais e legados.
- Preservar UTMs permitidos nos links públicos e nunca incluir respostas financeiras nesses parâmetros.
