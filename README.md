# Rota PMMG

O Rota PMMG é uma plataforma gratuita e independente para quem estuda para concursos públicos em Minas Gerais. O foco de estudo é a Polícia Militar de Minas Gerais, com um guia para acompanhar a Polícia Civil, as guardas municipais e outras carreiras no estado.

[**Abrir o Rota PMMG**](https://fabrizziopenchel.github.io/rota-pmmg/)

## O que você encontra

- **Concursos MG.** Busque por cargo ou órgão, filtre por região, cidade, área e situação e salve os editais de interesse. As fichas mostram os prazos cadastrados e apontam para o edital, o diário oficial ou a banca responsável.
- **Simulado PMMG.** Responda a oito questões de Português, Matemática, Direito e Inglês com correção imediata.
- **Painel de desempenho.** Veja a nota mais recente, em quais matérias errou mais e por onde começar a revisão. Após repetir o mesmo conjunto de questões, compare a nota com a tentativa anterior em pontos percentuais.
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
