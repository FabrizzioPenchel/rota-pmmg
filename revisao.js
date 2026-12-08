// Revisão espaçada: cada erro dos simulados entra na caixa 0 e volta em intervalos crescentes.
// Acertar a revisão sobe de caixa; errar volta para a caixa 0; passar da última caixa domina a questão.
const Revisao = (() => {
    const chave = 'rota_pmmg_revisao_v1';
    const intervalos = [1, 3, 7, 21]; // dias até a próxima revisão em cada caixa
    const xpPorAcerto = 5;

    function dia(data) {
        return new Date(data).toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    }

    function emDias(n) {
        return dia(Date.now() + n * 864e5);
    }

    function formatar(data) {
        return new Date(`${data}T12:00:00-03:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' });
    }

    function ler() {
        try {
            const dados = JSON.parse(localStorage.getItem(chave));
            return {
                itens: dados?.itens && typeof dados.itens === 'object' ? dados.itens : {},
                dominadas: Number.isInteger(dados?.dominadas) ? dados.dominadas : 0
            };
        } catch {
            return { itens: {}, dominadas: 0 };
        }
    }

    function salvar(dados) {
        try {
            localStorage.setItem(chave, JSON.stringify(dados));
            return true;
        } catch {
            return false;
        }
    }

    function registrarErros(questoes, respostas) {
        const dados = ler();
        questoes.forEach((questao, i) => {
            if (respostas[i] === questao.correta) return;
            dados.itens[questao.id] = { caixa: 0, proxima: emDias(intervalos[0]), erros: (dados.itens[questao.id]?.erros || 0) + 1 };
        });
        return salvar(dados);
    }

    function todas() {
        return Object.entries(ler().itens).map(([id, item]) => ({ id, ...item }));
    }

    function pendentes() {
        const hoje = dia(Date.now());
        return todas().filter(item => item.proxima <= hoje)
            .sort((a, b) => a.proxima.localeCompare(b.proxima) || b.erros - a.erros);
    }

    function proximaData() {
        return todas().map(item => item.proxima).sort()[0] || null;
    }

    function dominadas() {
        return ler().dominadas;
    }

    function remover(id) {
        const dados = ler();
        delete dados.itens[id];
        salvar(dados);
    }

    // Registra o resultado de uma revisão e devolve { dominada, dias } (dias até voltar).
    function responder(id, acertou) {
        const dados = ler();
        const item = dados.itens[id];
        if (!item) return null;
        let dominada = false;
        if (!acertou) {
            item.caixa = 0;
            item.erros++;
        } else if (item.caixa + 1 >= intervalos.length) {
            dominada = true;
        } else {
            item.caixa++;
        }
        const dias = intervalos[item.caixa];
        if (dominada) {
            delete dados.itens[id];
            dados.dominadas++;
        } else {
            item.proxima = emDias(dias);
        }
        salvar(dados);
        Progresso.adicionarXp(acertou ? xpPorAcerto : 0);
        return { dominada, dias };
    }

    return { intervalos, xpPorAcerto, formatar, registrarErros, todas, pendentes, proximaData, dominadas, remover, responder };
})();
