const perguntas = [
    {
        id: 'pt-porques-1',
        materia: 'portugues',
        pergunta: "Assinale a alternativa em que o espaço em branco deve ser preenchido corretamente com “porquê”.",
        opcoes: [
            "A) Você não trouxe o caderno _______?",
            "B) Esse é o motivo _______ ele não veio.",
            "C) Vim aqui rápido _______ você chamou.",
            "D) A pedra rola _______ é arredondada.",
            "E) Quis saber o _______ da sua visita."
        ],
        correta: 4,
        explicacao: "“Porquê” é substantivo e vem com artigo: 'o porquê'."
    },
    {
        id: 'pt-porques-2',
        materia: 'portugues',
        pergunta: "Qual forma deve ser usada como substantivo?",
        opcoes: ["Por que", "Porque", "Por quê", "Porquê"],
        correta: 3,
        explicacao: "Porquê (junto e com acento) é substantivo."
    },
    {
        id: 'mat-percentual',
        materia: 'matematica',
        pergunta: 'Um candidato acertou 30 das 40 questões. Qual foi seu percentual de acertos?',
        opcoes: ['60%', '70%', '75%', '80%'],
        correta: 2,
        explicacao: 'Divida 30 por 40 e multiplique o resultado por 100.'
    },
    {
        id: 'mat-proporcao',
        materia: 'matematica',
        pergunta: 'Uma turma usa 3 salas para acomodar 72 candidatos igualmente. Quantos candidatos cabem em 5 salas com a mesma capacidade?',
        opcoes: ['105', '120', '125', '144'],
        correta: 1,
        explicacao: 'Cada sala acomoda 72 ÷ 3 = 24 candidatos. Em 5 salas cabem 120.'
    },
    {
        id: 'dir-constituicao',
        materia: 'direito',
        pergunta: 'Segundo o art. 5º da Constituição Federal, a manifestação do pensamento é livre. O que o inciso IV veda?',
        opcoes: ['A crítica a atos públicos', 'A reunião pacífica', 'O anonimato', 'O direito de resposta'],
        correta: 2,
        explicacao: 'O art. 5º, IV, veda o anonimato.'
    },
    {
        id: 'dir-lindb',
        materia: 'direito',
        pergunta: 'Conforme a LINDB, se uma lei não dispuser de outro prazo, quantos dias após a publicação oficial ela começa a vigorar no país?',
        opcoes: ['15 dias', '30 dias', '45 dias', '90 dias'],
        correta: 2,
        explicacao: 'O art. 1º da LINDB estabelece 45 dias, salvo disposição contrária.'
    },
    {
        id: 'en-timetable',
        materia: 'ingles',
        pergunta: '“The exam starts at nine, but candidates must arrive by eight.” Até que horário os candidatos devem chegar?',
        opcoes: ['Até as oito', 'Até as nove', 'Depois das nove', 'Entre nove e dez'],
        correta: 0,
        explicacao: '“By eight” indica o prazo máximo para chegar, às oito horas.'
    },
    {
        id: 'en-reading',
        materia: 'ingles',
        pergunta: '“Although the library was closed, Lucas could access the study material online.” O que a frase informa?',
        opcoes: ['Lucas estudou dentro da biblioteca.', 'O material estava disponível pela internet.', 'A biblioteca abriu mais tarde.', 'Lucas perdeu o acesso ao material.'],
        correta: 1,
        explicacao: '“Could access the study material online” significa que pôde acessar o material pela internet.'
    }
];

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

        <p id="feedback" class="quiz-feedback" role="status"></p>

        <button id="btnProxima" class="btn btn-primary" hidden onclick="proximaPergunta()">
            ${perguntaAtual === perguntas.length - 1 ? 'Ver resultado' : 'Próxima pergunta'}
        </button>
    `;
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
    const { tentativa, anterior, salvo } = resultado;
    const [prioridade, dados] = Progresso.revisao(tentativa)[0];
    const materia = Progresso.materias[prioridade];
    const diagnostico = Progresso.revisao(tentativa).map(([id, dados]) =>
        `<li><a href="${Progresso.materias[id].aula}">${Progresso.materias[id].nome}</a><span>${dados.erros} de ${dados.total}</span></li>`).join('');

    container.innerHTML = `
        <div class="quiz-result">
            <h2 tabindex="-1">Simulado concluído</h2>
            <p class="score-line">${Progresso.porcentagem(tentativa)}% de acerto</p>
            <p>Você acertou ${tentativa.acertos} de ${tentativa.total} questões.</p>
            <p>${Progresso.resumo(tentativa, anterior)}</p>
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

    container.querySelector('h2').focus();
}
