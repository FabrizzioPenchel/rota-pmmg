# Rota PMMG

O Rota PMMG é uma plataforma gratuita e independente para quem estuda para concursos públicos em Minas Gerais. O foco de estudo é a Polícia Militar de Minas Gerais, com um guia para acompanhar a Polícia Civil, as guardas municipais e outras carreiras no estado.

[**Abrir o Rota PMMG**](https://rota-pmmg.pages.dev/)

## O que você encontra

- **Concursos MG.** Busque por cargo ou órgão, filtre por região, cidade, área e situação e salve os editais de interesse. As fichas mostram os prazos cadastrados e apontam para o edital, o diário oficial ou a banca responsável.
- **Simulado PMMG.** Responda a oito questões de Português, Matemática, Direito e Inglês com correção imediata.
- **Painel de desempenho.** Veja a nota mais recente, em quais matérias errou mais e por onde começar a revisão. Após repetir o mesmo conjunto de questões, compare a nota com a tentativa anterior em pontos percentuais.
- **Revisão espaçada.** Os erros dos simulados voltam para revisão em 1, 3, 7 e 21 dias, até a questão ser dominada. Cada acerto na revisão rende XP.
- **Guará e patentes.** O mentor Guará comenta cada resposta, e o XP dos simulados e das revisões faz você subir de patente, de Candidato a Subtenente.
- **Materiais de estudo.** Acesse as videoaulas de Português e Matemática e consulte os PDFs de Constituição Federal e LINDB na seção de Direito.

O catálogo inicial é uma seleção de editais de Belo Horizonte, da Região Metropolitana, do interior e de âmbito estadual. A página mostra a data da última checagem editorial. A situação das inscrições é calculada com base nas datas e nos horários cadastrados. Para confirmar requisitos, horários e retificações, consulte as fontes oficiais indicadas em cada ficha.

O nome usado na saudação, os resultados dos simulados e os favoritos ficam no armazenamento local do navegador. Eles são específicos do endereço e do perfil de navegador usados para acessar o site.

## Rodar localmente

O site usa HTML, CSS e JavaScript sem etapa de compilação. Com o Python 3 instalado, execute:

```sh
git clone https://github.com/FabrizzioPenchel/rota-pmmg.git
cd rota-pmmg
python -m http.server 8000 --bind 127.0.0.1
```

Abra [o painel local](http://127.0.0.1:8000/). Para conferir o fluxo completo, conclua um simulado, abra **Seu desempenho** e recarregue a página. Em **Concursos MG**, aplique um filtro, salve um edital e selecione **Somente salvos**.

## Manter o catálogo

Os dados ficam em [`catalogo-concursos.js`](catalogo-concursos.js). O código de [`concursos.js`](concursos.js) usa esses dados para exibir a situação dos editais, aplicar os filtros e gerenciar os favoritos.

1. Confira o edital original e as retificações mais recentes no diário oficial ou na página do órgão. Consulte também o cronograma na banca indicada pelo órgão.
2. Cadastre os links das fontes que sustentam cada prazo. Preserve o `id` de cada edital para manter os favoritos existentes.
3. Registre as datas no horário de Brasília usando `AAAA-MM-DDTHH:mm` quando houver horário publicado e `AAAA-MM-DD` quando houver apenas a data. Uma data sem hora abrange o dia inteiro. Preencha `situacao` em caso de suspensão, cancelamento ou confirmação de encerramento sem uma janela de inscrições cadastrada.
4. Atualize `verificadoEm` e os resumos de acompanhamento após revisar as fontes. Abra o guia localmente para conferir os novos prazos e links.

## Créditos

Desenvolvido por [Fabrizzio Penchel](https://github.com/FabrizzioPenchel).

## Academia na nuvem — beta

Este pacote é incremental: sobreponha ao repositório existente, sem excluir os outros arquivos. A página `academia-nuvem.html` usa a URL e a chave publicável do projeto Supabase já criado. Não há chave secreta. O SDK via CDN está fixado na versão 2.120.0. O login antigo, os simulados e a revisão local permanecem separados da Academia; não há migração de XP antigo.

Antes de testar cadastro, configure em Authentication > URL Configuration: Site URL `https://rota-pmmg.pages.dev/`, redirect URL `https://rota-pmmg.pages.dev/academia-nuvem.html` e, para teste local, `http://127.0.0.1:8000/academia-nuvem.html`. Confira confirmação por e-mail e limites de SMTP; o remetente padrão do Supabase pode restringir envios a membros da organização. Para lançamento público, configure SMTP próprio, proteção antiabuso e política de privacidade.

Testar com duas contas: cadastro, confirmação, entrar, acertar a mesma questão duas vezes (+10 e depois +0), errar, conferir data de revisão, sair, entrar em outro navegador, verificar isolamento entre contas. Não publicar antes de testar. Google, recuperação de senha, sincronização dos simulados antigos e IA ainda não implementados.

## Publicação na Cloudflare

Envie os arquivos extraídos deste ZIP à raiz do repositório existente, preferencialmente em uma branch de teste. Não exclua arquivos que não estão no ZIP. Confira o deploy na Cloudflare e abra a página Academia na nuvem. Valide o cadastro e a autorização com duas contas antes de divulgar a versão. O GitHub Pages antigo pode sair do ar se o repositório for tornado privado no plano GitHub Free.
