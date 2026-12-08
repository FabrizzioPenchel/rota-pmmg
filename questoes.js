// Banco de questões do Rota PMMG, usado pelo simulado e pela revisão espaçada.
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
