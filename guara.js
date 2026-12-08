// Guará, o mentor do Rota PMMG: poses e falas usadas em simulados e no painel.
const Guara = (() => {
    const poses = {
        parabens: { img: 'assets/guara-parabens.webp', titulo: 'Parabéns!', texto: 'Você acertou!' },
        pense: { img: 'assets/guara-pense.webp', titulo: 'Pense bem!', texto: 'Releia o enunciado.' },
        evolucao: { img: 'assets/guara-evolucao.webp', titulo: 'Boa evolução!', texto: 'Você está no caminho certo!' },
        foco: { img: 'assets/guara-foco.webp', titulo: 'Foco!', texto: 'Vamos revisar este tema.' }
    };

    // Mostra o Guará dentro de `destino`. `fala` troca o título e o texto padrão da pose.
    function mostrar(destino, pose, fala = {}) {
        if (!destino || !poses[pose]) return;
        const dados = { ...poses[pose], ...fala };
        const imagem = document.createElement('img');
        const titulo = document.createElement('strong');
        const texto = document.createElement('span');
        const balao = document.createElement('div');
        imagem.src = dados.img;
        imagem.alt = '';
        imagem.width = imagem.height = 64;
        titulo.textContent = dados.titulo;
        texto.textContent = dados.texto;
        balao.append(titulo, texto);
        destino.className = 'guara-fala';
        destino.replaceChildren(imagem, balao);
    }

    return { poses, mostrar };
})();
