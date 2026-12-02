(() => {
    const rotulos = {
        abertas: 'Inscrições abertas',
        previstas: 'Inscrições previstas',
        encerradas: 'Inscrições encerradas',
        suspenso: 'Edital suspenso',
        cancelado: 'Edital cancelado',
        conferir: 'Consulte o edital'
    };
    const formatador = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' });
    const chaveFavoritos = 'rota_pmmg_concursos_salvos_v1';
    const filtros = document.getElementById('catalog-filters');
    const query = document.getElementById('catalog-query');
    const regiao = document.getElementById('catalog-region');
    const cidade = document.getElementById('catalog-city');
    const area = document.getElementById('catalog-area');
    const situacao = document.getElementById('catalog-status');
    const somenteFavoritos = document.getElementById('catalog-favorites');
    const resultados = document.getElementById('catalog-results');
    const contagem = document.getElementById('catalog-count');
    const favoritos = carregarFavoritos();

    function carregarFavoritos() {
        try {
            const salvos = JSON.parse(localStorage.getItem(chaveFavoritos));
            return new Set(Array.isArray(salvos) ? salvos : []);
        } catch {
            return new Set();
        }
    }

    function componente(tag, texto, classe) {
        const elemento = document.createElement(tag);
        if (texto) elemento.textContent = texto;
        if (classe) elemento.className = classe;
        return elemento;
    }

    function links(fontes) {
        const lista = componente('ul', '', 'source-links');
        fontes.forEach(([rotulo, endereco]) => {
            const item = componente('li');
            const link = componente('a', rotulo);
            link.href = endereco;
            item.append(link);
            lista.append(item);
        });
        return lista;
    }

    function dataBrasilia(valor, fimDoDia = false) {
        if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(valor)) return NaN;
        const dia = valor.slice(0, 10);
        const data = new Date(`${dia}T00:00:00Z`);
        if (!Number.isFinite(data.getTime()) || data.toISOString().slice(0, 10) !== dia) return NaN;
        const hora = valor.slice(11) || (fimDoDia ? '23:59' : '00:00');
        if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(hora)) return NaN;
        // Datas do catálogo seguem o horário de Brasília, UTC−3 nos editais cobertos.
        return Date.parse(`${dia}T${hora}:${fimDoDia && valor.length === 10 ? '59.999' : '00'}-03:00`);
    }

    function dataLegivel(valor) {
        if (!Number.isFinite(dataBrasilia(valor))) return '';
        const [dia, hora] = valor.split('T');
        const data = formatador.format(new Date(`${dia}T00:00:00Z`));
        return hora ? `${data} às ${hora}` : data;
    }

    function estado(edital, agora) {
        if (edital.situacao && Object.hasOwn(rotulos, edital.situacao)) return edital.situacao;
        const [inicio, fim] = edital.inscricoes ?? [];
        const de = dataBrasilia(inicio);
        const ate = dataBrasilia(fim, true);
        if (!Number.isFinite(de) || !Number.isFinite(ate) || de > ate) return 'conferir';
        if (agora < de) return 'previstas';
        return agora <= ate ? 'abertas' : 'encerradas';
    }

    function normalizar(texto) {
        return texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    }

    function popular(select, valores) {
        const ordenados = [...new Set(valores)].sort((a, b) => a.localeCompare(b, 'pt-BR'));
        select.append(...ordenados.map(valor => new Option(valor, valor)));
    }

    function card(edital, status) {
        const artigo = componente('article', '', 'opportunity');
        const topo = componente('div', '', 'opportunity-top');
        const botao = componente('button', '', 'favorite-button');
        botao.type = 'button';
        botao.dataset.edital = edital.id;
        botao.setAttribute('aria-label', `Salvar ${edital.titulo}`);
        atualizarBotao(botao, favoritos.has(edital.id));
        topo.append(componente('span', rotulos[status], `status-pill ${status}`), botao);
        artigo.append(
            topo,
            componente('p', `${edital.orgao} · Edital ${edital.edital}`, 'opportunity-meta'),
            componente('h3', edital.titulo),
            componente('p', `${edital.cidade} · ${edital.regiao}`, 'opportunity-meta'),
            componente('p', edital.descricao)
        );
        const fatos = componente('dl', '', 'opportunity-facts');
        const inscricoes = edital.inscricoes?.map(dataLegivel);
        const campos = [
            ['Inscrições (Brasília)', inscricoes?.every(Boolean) && inscricoes.join(' até ')],
            ['Prova prevista', dataLegivel(edital.prova)],
            ['Escolaridade', edital.escolaridade],
            ['Vagas no edital', edital.vagas]
        ];
        campos.forEach(([rotulo, valor]) => {
            if (!valor) return;
            const campo = componente('div');
            campo.append(componente('dt', rotulo), componente('dd', valor));
            fatos.append(campo);
        });
        if (fatos.childElementCount) artigo.append(fatos);
        artigo.append(links(edital.fontes));
        return artigo;
    }

    function atualizarBotao(botao, salvo) {
        botao.textContent = salvo ? 'Salvo' : 'Salvar';
        botao.setAttribute('aria-pressed', String(salvo));
    }

    function renderizar() {
        const agora = Date.now();
        const termos = normalizar(query.value).trim().split(/\s+/);
        const ordem = ['abertas', 'previstas', 'conferir', 'encerradas', 'suspenso', 'cancelado'];
        const itens = catalogoConcursos.editais.map(edital => ({ edital, status: estado(edital, agora) }))
            .filter(({ edital, status }) => {
                const texto = normalizar([edital.titulo, edital.orgao, edital.cidade,
                    edital.regiao, edital.edital, edital.descricao, edital.palavrasChave, ...edital.areas].join(' '));
                const naRegiao = !regiao.value || regiao.value === edital.regiao ||
                    (regiao.value === 'Região Metropolitana de BH' && edital.regiao === 'Belo Horizonte');
                return naRegiao && (!cidade.value || edital.cidade === cidade.value) &&
                    (!area.value || edital.areas.includes(area.value)) &&
                    (!situacao.value || status === situacao.value) &&
                    (!somenteFavoritos.checked || favoritos.has(edital.id)) &&
                    termos.every(termo => texto.includes(termo));
            })
            .sort((a, b) => ordem.indexOf(a.status) - ordem.indexOf(b.status));
        contagem.textContent = itens.length === 1 ? '1 edital encontrado' : `${itens.length} editais encontrados`;
        resultados.replaceChildren(...itens.map(({ edital, status }) => card(edital, status)));
        if (!itens.length) resultados.append(componente('p', 'Nenhum edital corresponde aos filtros selecionados.', 'muted'));
    }

    document.getElementById('catalog-date').textContent = `Última checagem em ${dataLegivel(catalogoConcursos.verificadoEm)}`;
    const painel = document.getElementById('career-sources');
    catalogoConcursos.carreiras.forEach(carreira => {
        const artigo = componente('article', '', 'career-card');
        artigo.append(componente('h3', carreira.titulo), componente('p', carreira.resumo), links(carreira.fontes));
        painel.append(artigo);
    });
    popular(regiao, catalogoConcursos.editais.map(edital => edital.regiao));
    popular(cidade, catalogoConcursos.editais.map(edital => edital.cidade));
    popular(area, catalogoConcursos.editais.flatMap(edital => edital.areas));
    situacao.append(...Object.entries(rotulos).map(([id, titulo]) => new Option(titulo, id)));
    filtros.addEventListener('input', renderizar);
    filtros.addEventListener('submit', evento => evento.preventDefault());
    filtros.addEventListener('reset', () => setTimeout(renderizar, 0));
    resultados.addEventListener('click', evento => {
        const botao = evento.target.closest('[data-edital]');
        if (!botao) return;
        const id = botao.dataset.edital;
        const salvo = !favoritos.has(id);
        if (salvo) favoritos.add(id);
        else favoritos.delete(id);
        let persistiu = true;
        try {
            localStorage.setItem(chaveFavoritos, JSON.stringify([...favoritos]));
        } catch {
            persistiu = false;
        }
        if (somenteFavoritos.checked) {
            renderizar();
            (resultados.querySelector('button') || somenteFavoritos).focus();
        } else {
            atualizarBotao(botao, salvo);
        }
        if (!persistiu) contagem.textContent = 'O navegador não conseguiu salvar a mudança para a próxima visita.';
    });
    window.addEventListener('pageshow', renderizar);
    renderizar();
})();
