# Rota PMMG — atualização incremental de conta (beta)

Envie os nove arquivos de código desta atualização para a raiz da branch `FabrizzioPenchel-patch-1`, mantendo o restante do pacote beta e as imagens `assets/guara-*.webp`. Não altere a main até validar.

## Supabase
Em Authentication > URL Configuration, Site URL: https://rota-pmmg.pages.dev/
Adicione as URLs de redirecionamento exatas:
- https://rota-pmmg.pages.dev/login
- https://rota-pmmg.pages.dev/login?recovery=1
- https://fabrizziopenchel-patch-1.rota-pmmg.pages.dev/login
- https://fabrizziopenchel-patch-1.rota-pmmg.pages.dev/login?recovery=1

Mantenha a confirmação de e-mail habilitada; o SMTP padrão do Supabase é restrito a testes com membros autorizados e não deve ser usado para lançamento público. Configure SMTP próprio antes do lançamento. Google permanece desabilitado em `auth-config.js` até configurar o provedor OAuth no Supabase e o consentimento no Google Cloud. Não coloque segredos do OAuth no navegador.

## Validação manual
1. Abra a URL estável de prévia da branch. Acesse Entrar e confirme que aparece o novo login com Guará.
2. Teste criação de conta, confirmação do e-mail, entrada, saída e recuperação de senha.
3. Abra a Academia; verifique que reutiliza a sessão e que o perfil pode ser editado.
4. Responda uma questão, saia e entre de novo. Confirme XP e revisão. Teste outra conta, que não deve ver dados da primeira.
5. Teste visitante e simulados. O histórico local não é migrado automaticamente e permanece neste navegador.
6. Revise privacidade-beta.html, formalize canal de atendimento, direitos, retenção e termos antes de permitir cadastros públicos.

Validação realizada: sintaxe JS e referências locais. Teste de navegador bloqueado pelo ambiente de execução; fluxos reais pendentes. Nenhuma alteração publicada automaticamente.
