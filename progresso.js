const Progresso = (() => {
    const chave = 'rota_pmmg_tentativas_v1';
    const materias = {
        portugues: { nome: 'Português', aula: 'aula-portugues.html' },
        matematica: { nome: 'Matemática', aula: 'aula-matematica.html' },
        direito: { nome: 'Direito', aula: 'aula-direito.html' },
        ingles: { nome: 'Inglês', aula: 'aula-ingles.html' }
    };

    function historico() {
        try {
            const tentativas = JSON.parse(localStorage.getItem(chave));
            return Array.isArray(tentativas) ? tentativas : [];
        } catch {
            return [];
        }
    }

    function registrar(questoes, respostas) {
        if (!questoes.length || respostas.length !== questoes.length ||
            questoes.some((questao, i) => !Number.isInteger(respostas[i]) || !questao.opcoes[respostas[i]])) {
            return null;
        }

        const porMateria = {};
        let acertos = 0;
        questoes.forEach((questao, i) => {
            const materia = porMateria[questao.materia] ??= { total: 0, erros: 0 };
            materia.total++;
            if (respostas[i] === questao.correta) acertos++;
            else materia.erros++;
        });

        const tentativa = {
            // Compara somente enunciados, alternativas e gabaritos equivalentes.
            conjunto: JSON.stringify(questoes.map(({ id, materia, pergunta, opcoes, correta }) =>
                [id, materia, pergunta, opcoes, correta]).sort((a, b) => a[0].localeCompare(b[0]))),
            data: new Date().toISOString(),
            total: questoes.length,
            acertos,
            porMateria
        };
        const tentativas = historico();
        const anterior = tentativas.findLast(item => item.conjunto === tentativa.conjunto);
        let salvo = true;
        try {
            localStorage.setItem(chave, JSON.stringify([...tentativas, tentativa]));
        } catch {
            salvo = false;
        }
        return { tentativa, anterior, salvo };
    }

    function porcentagem(tentativa) {
        return Math.round(tentativa.acertos / tentativa.total * 100);
    }

    function revisao(tentativa) {
        return Object.entries(tentativa.porMateria).sort(([a, dadosA], [b, dadosB]) =>
            dadosB.erros - dadosA.erros ||
            dadosB.erros / dadosB.total - dadosA.erros / dadosA.total ||
            materias[a].nome.localeCompare(materias[b].nome, 'pt-BR'));
    }

    function resumo(tentativa, anterior) {
        if (!anterior) return 'Primeira tentativa com este conjunto de questões.';
        const antes = porcentagem(anterior);
        const agora = porcentagem(tentativa);
        const diferenca = agora - antes;
        if (diferenca === 0) return `Mesmo resultado da tentativa comparável anterior (${antes}%).`;
        const variacao = diferenca > 0 ? `+${diferenca}` : `${diferenca}`;
        return `${variacao} pontos percentuais em relação à tentativa comparável anterior (${antes}%).`;
    }

    return { materias, historico, registrar, porcentagem, revisao, resumo };
})();
