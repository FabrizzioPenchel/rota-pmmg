const Progresso = (() => {
    const chave = 'rota_pmmg_tentativas_v1';
    const materias = {
        portugues: { nome: 'Português', aula: 'aula-portugues.html' },
        matematica: { nome: 'Matemática', aula: 'aula-matematica.html' },
        direito: { nome: 'Direito', aula: 'aula-direito.html' },
        ingles: { nome: 'Inglês', aula: 'aula-ingles.html' }
    };

    // Patentes inspiradas na carreira de praças da PM. O XP vem dos simulados salvos neste navegador.
    const patentes = [
        { nome: 'Candidato', xp: 0 },
        { nome: 'Aluno-Soldado', xp: 50 },
        { nome: 'Soldado 2ª Classe', xp: 150 },
        { nome: 'Soldado 1ª Classe', xp: 300 },
        { nome: 'Cabo', xp: 500 },
        { nome: '3º Sargento', xp: 800 },
        { nome: '2º Sargento', xp: 1200 },
        { nome: '1º Sargento', xp: 1700 },
        { nome: 'Subtenente', xp: 2400 }
    ];

    // XP e dias de estudo que não vêm de simulados (por exemplo, revisões).
    const chaveExtra = 'rota_pmmg_extra_v1';

    function extra() {
        try {
            const dados = JSON.parse(localStorage.getItem(chaveExtra));
            return { xp: Number.isFinite(dados?.xp) ? dados.xp : 0, dias: Array.isArray(dados?.dias) ? dados.dias : [] };
        } catch {
            return { xp: 0, dias: [] };
        }
    }

    function adicionarXp(ganho) {
        const dados = extra();
        const hoje = dia(new Date());
        dados.xp += ganho;
        if (!dados.dias.includes(hoje)) dados.dias.push(hoje);
        try { localStorage.setItem(chaveExtra, JSON.stringify(dados)); } catch { /* sem armazenamento disponível */ }
    }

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

    // 10 XP por acerto, mais 20 de bônus quando a tentativa não tem erros.
    function xpDaTentativa(tentativa) {
        return tentativa.acertos * 10 + (tentativa.acertos === tentativa.total ? 20 : 0);
    }

    function xp() {
        return historico().reduce((soma, tentativa) => soma + xpDaTentativa(tentativa), extra().xp);
    }

    function patente(total = xp()) {
        const i = patentes.findLastIndex(item => total >= item.xp);
        const atual = patentes[i];
        const proxima = patentes[i + 1] || null;
        return {
            atual,
            proxima,
            faltam: proxima ? proxima.xp - total : 0,
            percentual: proxima ? Math.round((total - atual.xp) / (proxima.xp - atual.xp) * 100) : 100
        };
    }

    function dia(data) {
        return new Date(data).toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    }

    // Dias seguidos com simulado. Se hoje ainda não teve, a contagem segue valendo a partir de ontem.
    function ofensiva() {
        const dias = new Set([...historico().map(tentativa => dia(tentativa.data)), ...extra().dias]);
        const cursor = new Date();
        if (!dias.has(dia(cursor))) cursor.setTime(cursor.getTime() - 864e5);
        let sequencia = 0;
        while (dias.has(dia(cursor))) {
            sequencia++;
            cursor.setTime(cursor.getTime() - 864e5);
        }
        return sequencia;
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

    return { materias, historico, registrar, porcentagem, revisao, resumo, xpDaTentativa, xp, adicionarXp, patente, ofensiva };
})();
