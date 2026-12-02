// script.js
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GESTÃO DE USUÁRIO (LOGIN E SAUDAÇÃO) ---
    // Tentamos pegar o nome de todas as chaves possíveis
    const nomeUsuario = localStorage.getItem('usuarioLogado') || localStorage.getItem('usuarioPMMG') || localStorage.getItem('nome');
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero h1 + p');
    const login = document.getElementById('btnLogin');

    if (nomeUsuario && heroTitle) {
        // Blindagem: Garante que o texto mude independente do que está no HTML
        const nome = document.createElement('span');
        nome.textContent = `${nomeUsuario}!`;
        heroTitle.replaceChildren('Bem-vindo de volta, ', nome);
        
        if (heroSubtitle) {
            heroSubtitle.textContent = 'Confira seu desempenho, revise as matérias e acompanhe os próximos concursos.';
        }

        if (login) {
            login.id = 'btnLogout';
            login.textContent = 'Sair';
            login.href = 'index.html';
            login.addEventListener('click', (e) => {
                e.preventDefault();
                ['usuarioLogado', 'usuarioPMMG', 'nome'].forEach(chave => localStorage.removeItem(chave));
                window.location.href = 'index.html'; 
            });
        }
    }


    atualizarDesempenho();
});

window.addEventListener('pageshow', evento => {
    if (evento.persisted) atualizarDesempenho();
});

function atualizarDesempenho() {
    const elScore = document.getElementById('last-score');
    if (!elScore) return;

    const scoreSalvo = localStorage.getItem('ultimo_score_portugues');
    const detalhes = document.getElementById('score-details');
    const historico = Progresso.historico();
    const ultima = historico.at(-1);

    if (!ultima) {
        if (scoreSalvo !== null && /^\d{1,3}$/.test(scoreSalvo) && Number(scoreSalvo) <= 100) {
            elScore.hidden = false;
            elScore.textContent = scoreSalvo + '%';
            detalhes.textContent = 'Nota salva do simulado anterior de Português.';
        }
        return;
    }

    elScore.hidden = false;
    elScore.textContent = `${Progresso.porcentagem(ultima)}%`;
    const data = new Date(ultima.data).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    detalhes.textContent = `${ultima.acertos} de ${ultima.total} acertos · ${data}`;

    const anterior = historico.slice(0, -1).findLast(item => item.conjunto === ultima.conjunto);
    const comparacao = document.getElementById('score-comparison');
    comparacao.hidden = false;
    comparacao.textContent = Progresso.resumo(ultima, anterior);

    const revisao = Progresso.revisao(ultima);
    const [prioridade, dados] = revisao[0];
    const detalheRevisao = document.getElementById('review-detail');
    const lista = document.getElementById('review-list');
    document.getElementById('review-heading').hidden = false;
    lista.hidden = false;
    lista.replaceChildren(...revisao.map(([id, dadosMateria]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const contagem = document.createElement('span');
        link.href = Progresso.materias[id].aula;
        link.textContent = Progresso.materias[id].nome;
        contagem.textContent = `${dadosMateria.erros} de ${dadosMateria.total}`;
        item.append(link, contagem);
        return item;
    }));
    detalheRevisao.textContent = dados.erros ?
        `Comece por ${Progresso.materias[prioridade].nome}.` :
        'Você acertou todas as questões.';
}

// --- 3. FUNÇÃO DE MUDAR CONTEÚDO (FORA DO DOMCONTENTLOADED) ---
// Deixamos fora para que o 'onclick' do HTML consiga enxergar a função
function mudarConteudo(caminhoPdf, titulo, idVideo) {
    const framePdf = document.getElementById('pdf-frame');
    const frameVideo = document.getElementById('video-frame');
    const tituloLei = document.getElementById('titulo-lei');
    const linkDownload = document.getElementById('link-download');

    if (framePdf) framePdf.src = caminhoPdf;
    if (tituloLei) tituloLei.innerText = titulo;
    if (linkDownload) linkDownload.href = caminhoPdf;
    
    if (frameVideo) {
        frameVideo.src = "https://www.youtube.com/embed/" + idVideo;
    }

    // Estilização da lista
    const itens = document.querySelectorAll('.lista-leis li');
    itens.forEach(item => item.classList.remove('ativo'));
    
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('ativo');
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
