let perguntaAtual = 0;
const respostas = [];

// ==========================
// CARREGAR PERGUNTA
// ==========================
window.carregarPergunta = function () {
    const container = document.getElementById('quiz-container');

    const q = perguntas[perguntaAtual];
    if (!q) return;

    container.innerHTML = `
        <p class="question-meta">${Progresso.materias[q.materia].nome} · Questão ${perguntaAtual + 1} de ${perguntas.length}</p>
        <div class="pergunta"><h3 tabindex="-1">${q.pergunta}</h3></div>

        <div class="opcoes">
            ${q.opcoes.map((opt, i) => `
                <button class="opcao-btn" onclick="verificarResposta(${i})">
                    ${opt}
                </button>
            `).join('')}
        </div>

        <div id="guara-slot"></div>
        <p id="feedback" class="quiz-feedback" role="status"></p>

        <button id="btnProxima" class="btn btn-primary" hidden onclick="proximaPergunta()">
            ${perguntaAtual === perguntas.length - 1 ? 'Ver resultado' : 'Próxima pergunta'}
        </button>
    `;
    Guara.mostrar(document.getElementById('guara-slot'), 'pense');
    container.querySelector('h3').focus();
};

// ==========================
// VERIFICAR RESPOSTA
// ==========================
window.verificarResposta = function (index) {
    const q = perguntas[perguntaAtual];
    if (!q?.opcoes[index] || respostas.length !== perguntaAtual) return;
    respostas.push(index);
    const botoes = document.querySelectorAll('.opcao-btn');
    const feedback = document.getElementById('feedback');

    botoes.forEach((btn, i) => {
        if (i === q.correta) {
            btn.classList.add('correta');
        } else if (i === index) {
            btn.classList.add('errada');
        }
        btn.disabled = true;
    });

    if (index === q.correta) {
        feedback.textContent = 'Resposta correta.';
    } else {
        feedback.textContent = `Resposta incorreta. ${q.explicacao}`;
    }

    Guara.mostrar(document.getElementById('guara-slot'), index === q.correta ? 'parabens' : 'foco');

    const proxima = document.getElementById('btnProxima');
    proxima.hidden = false;
    proxima.focus();
};

// ==========================
// PRÓXIMA PERGUNTA
// ==========================
window.proximaPergunta = function () {
    if (perguntaAtual >= perguntas.length || respostas.length !== perguntaAtual + 1) return;
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
};

// ==========================
// RESULTADO FINAL
// ==========================
function mostrarResultado() {
    const container = document.getElementById('quiz-container');
    const resultado = Progresso.registrar(perguntas, respostas);
    if (!resultado) return;
    Revisao.registrarErros(perguntas, respostas);
    const { tentativa, anterior, salvo } = resultado;
    const [prioridade, dados] = Progresso.revisao(tentativa)[0];
    const materia = Progresso.materias[prioridade];
    const diagnostico = Progresso.revisao(tentativa).map(([id, dados]) =>
        `<li><a href="${Progresso.materias[id].aula}">${Progresso.materias[id].nome}</a><span>${dados.erros} de ${dados.total}</span></li>`).join('');

    const ganho = Progresso.xpDaTentativa(tentativa);
    const totalXp = Progresso.xp();
    const patente = Progresso.patente(totalXp).atual;
    const patenteAnterior = Progresso.patente(totalXp - ganho).atual;
    const promocao = patente.nome !== patenteAnterior.nome;
    const erros = tentativa.total - tentativa.acertos;

    container.innerHTML = `
        <div class="quiz-result">
            <div id="guara-slot"></div>
            <h2 tabindex="-1">Simulado concluído</h2>
            <p class="score-line">${Progresso.porcentagem(tentativa)}% de acerto</p>
            <p>Você acertou ${tentativa.acertos} de ${tentativa.total} questões.</p>
            <p>${Progresso.resumo(tentativa, anterior)}</p>
            <p><strong>+${ganho} XP</strong> neste simulado · patente atual: <strong>${patente.nome}</strong>${promocao ? ' (promoção!)' : ''}</p>
            ${erros ? `<p>${erros} ${erros === 1 ? 'questão entrou' : 'questões entraram'} na <a href="revisao.html">revisão espaçada</a> e volta amanhã.</p>` : ''}
            <p>${dados.erros ? `Comece a revisão por <a href="${materia.aula}">${materia.nome}</a>.` : 'Você acertou todas as questões.'}</p>
            <h3>Erros por matéria</h3>
            <ul class="subject-results">${diagnostico}</ul>
            ${salvo ? '' : '<p role="status">O navegador não conseguiu salvar esta tentativa.</p>'}
            <div class="buttons">
                <a href="index.html#desempenho" class="btn btn-primary">Ver meu progresso</a>
                <button type="button" onclick="location.reload()" class="btn btn-secondary">Refazer simulado</button>
            </div>
        </div>
    `;

    Guara.mostrar(document.getElementById('guara-slot'), Progresso.porcentagem(tentativa) >= 70 ? 'evolucao' : 'foco',
        promocao ? { titulo: 'Promoção!', texto: `Agora você é ${patente.nome}.` } : {});
    container.querySelector('h2').focus();
}
