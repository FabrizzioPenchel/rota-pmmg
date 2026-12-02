const catalogoConcursos = {
    verificadoEm: '2026-12-02',
    carreiras: [
        {
            titulo: 'Polícia Militar de Minas Gerais',
            resumo: 'O CFO/2027 consta no catálogo. Para novas seleções de Soldado, acompanhe os comunicados do CRS.',
            fontes: [
                ['Centro de Recrutamento e Seleção', 'https://www.policiamilitar.mg.gov.br/site/crs'],
                ['Sistema de concursos da PMMG', 'https://inscricaocrs.policiamilitar.mg.gov.br/#/concurso/search/1']
            ]
        },
        {
            titulo: 'Polícia Civil de Minas Gerais',
            resumo: 'Os concursos consultados têm resultados ou nomeações publicados. Sem novas inscrições verificadas na consulta.',
            fontes: [
                ['Notícias da PCMG', 'https://www.policiacivil.mg.gov.br/pagina/imprensa'],
                ['Delegado • FGV', 'https://conhecimento.fgv.br/concursos/pcmg24/01'],
                ['Nomeações • Agência Minas', 'https://www.agenciaminas.mg.gov.br/noticia/governo-de-minas-nomeia-267-novos-policiais-civis']
            ]
        },
        {
            titulo: 'Guardas municipais de BH e entorno',
            resumo: 'Sem nova inscrição verificada nas guardas de Belo Horizonte, Contagem, Betim e Nova Lima. No interior, o edital de Paraguaçu inclui Guarda Civil Municipal.',
            fontes: [
                ['Belo Horizonte • Guarda Civil', 'https://prefeitura.pbh.gov.br/seguranca/oportunidades-de-trabalho/concurso-publico-01-2019'],
                ['Contagem • Editais', 'https://portal.contagem.mg.gov.br/portal/editais/3'],
                ['Betim • Concursos', 'https://www.betim.mg.gov.br/portal/secretarias-paginas/176/concursos/'],
                ['Nova Lima • Guarda Civil', 'https://www.novalima.mg.gov.br/cidadao/noticias/nova_lima_convoca_mais_20_guardas_civis_municipais_para_curso_de_formacao']
            ]
        }
    ],
    editais: [
        {
            id: 'pmmg-cfo-2027',
            titulo: 'Curso de Formação de Oficiais · CFO/2027',
            orgao: 'Polícia Militar de Minas Gerais',
            palavrasChave: 'PMMG',
            edital: 'DRH/CRS 11/2026',
            cidade: 'Belo Horizonte',
            regiao: 'Estadual',
            areas: ['Segurança pública'],
            descricao: 'Formação em Belo Horizonte. Locais de prova em diferentes cidades de Minas Gerais.',
            vagas: '90',
            escolaridade: 'Bacharelado em Direito',
            inscricoes: ['2026-11-10', '2026-12-10'],
            prova: '2027-01-10',
            fontes: [
                ['Edital oficial', 'https://policiamilitar.mg.gov.br/conteudoportal/sites/concurso/030920260905177550.pdf'],
                ['Inscrições no CRS', 'https://inscricaocrs.policiamilitar.mg.gov.br/#/concurso/search/1']
            ]
        },
        {
            id: 'contagem-01-2026',
            titulo: 'Fiscalização, TI, saúde e outras áreas',
            orgao: 'Prefeitura de Contagem',
            edital: '01/2026',
            cidade: 'Contagem',
            regiao: 'Região Metropolitana de BH',
            areas: ['Administração', 'Fiscalização', 'Saúde', 'Tecnologia e engenharia'],
            descricao: 'Prazo prorrogado pela retificação publicada no Diário Oficial de Contagem, edição 6413 Complementar.',
            vagas: '269',
            escolaridade: 'Médio, técnico e superior',
            inscricoes: ['2026-10-19T09:00', '2026-12-03T16:00'],
            prova: '2027-01-24',
            fontes: [
                ['Edital e retificações', 'https://portal.contagem.mg.gov.br/portal/editais/0/3/6171/'],
                ['Prorrogação • Prefeitura', 'https://portal.contagem.mg.gov.br/portal/noticias/0/3/85077/prorrogadas-as-inscricoes-para-o-concurso-publico-da-prefeitura-de-contagem/'],
                ['Inscrições • IBGP', 'https://novo.ibgpconcursos.com.br/concurso.jsp?cod=739']
            ]
        },
        {
            id: 'santaluzia-01-2026',
            titulo: 'Administração, educação, saúde e outras áreas',
            orgao: 'Prefeitura de Santa Luzia',
            edital: '01/2026',
            cidade: 'Santa Luzia',
            regiao: 'Região Metropolitana de BH',
            areas: ['Administração', 'Educação', 'Fiscalização', 'Saúde', 'Tecnologia e engenharia'],
            descricao: 'Cargos efetivos. O período para pedir isenção vai das 8h de 14/12 às 17h de 16/12/2026.',
            inscricoes: ['2026-12-17T08:00', '2027-01-15T17:00'],
            fontes: [
                ['Diário Oficial de Santa Luzia', 'https://dom.santaluzia.mg.gov.br/?mec-events=smae-concurso-publico-edital-01-2026'],
                ['Edital retificado e inscrições • Cotec', 'https://cotec.fadenor.com.br/informacoes/36/']
            ]
        },
        {
            id: 'bh-smed-001-2026',
            titulo: 'Professor da Rede Municipal de Educação',
            orgao: 'Secretaria Municipal de Educação de Belo Horizonte',
            edital: '001/2026',
            cidade: 'Belo Horizonte',
            regiao: 'Belo Horizonte',
            areas: ['Educação'],
            descricao: 'Inscrição municipal gratuita. A seleção usa a Prova Nacional Docente (PND) 2026 e exige inscrição própria na etapa municipal.',
            escolaridade: 'Formação superior conforme o cargo',
            inscricoes: ['2026-12-21T00:00', '2027-01-19T23:59'],
            fontes: [
                ['Página do concurso • SMED', 'https://prefeitura.pbh.gov.br/educacao/oportunidades-de-trabalho/concurso-publico-001-2026'],
                ['Edital retificado', 'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/educacao/oportunidades-de-trabalho/edital-01-2026-retificado.pdf']
            ]
        },
        {
            id: 'baldim-01-2026',
            titulo: 'Enfermagem e odontologia da Saúde da Família',
            orgao: 'Prefeitura de Baldim',
            edital: '01/2026',
            cidade: 'Baldim',
            regiao: 'Região Metropolitana de BH',
            areas: ['Saúde'],
            descricao: 'Vagas para técnico em enfermagem, enfermeiro e dentista, com cadastro de reserva.',
            vagas: '10 + cadastro de reserva',
            escolaridade: 'Técnico e superior',
            inscricoes: ['2026-10-14', '2026-11-12'],
            prova: '2026-12-06',
            fontes: [['Edital e cronograma • Prefeitura', 'https://baldim.mg.gov.br/wsite/?page_id=7533']]
        },
        {
            id: 'pcmg-auxiliar-pericia-01-2025',
            titulo: 'Técnico-assistente · Auxiliar de perícia',
            orgao: 'Polícia Civil de Minas Gerais',
            palavrasChave: 'PCMG',
            edital: '01/2025',
            cidade: 'Belo Horizonte',
            regiao: 'Estadual',
            areas: ['Segurança pública'],
            descricao: 'Resultado final publicado em junho de 2026. Acompanhe as publicações da banca para atos posteriores.',
            vagas: '104',
            escolaridade: 'Ensino médio',
            inscricoes: ['2026-01-07', '2026-02-06'],
            prova: '2026-03-29',
            fontes: [
                ['Edital de abertura', 'https://cdn.cebraspe.org.br/concursos/PC_MG_25_TPAG/arquivos/3DE09EB25BF7FB9DAD45DD6B6BFD98BEB4081058640F5A31E7B9620D1F9D2A68.html'],
                ['Comunicados • Cebraspe', 'https://www.cebraspe.org.br/concursos/PC_MG_25_TPAG']
            ]
        },
        {
            id: 'bh-guarda-01-2019',
            titulo: 'Guarda Civil Municipal de Belo Horizonte',
            orgao: 'Secretaria Municipal de Segurança e Prevenção',
            edital: '01/2019',
            cidade: 'Belo Horizonte',
            regiao: 'Belo Horizonte',
            areas: ['Segurança pública'],
            descricao: 'Publicação de 26/11/2026 sobre exames médicos em cumprimento de decisão judicial. Consulte a página para acompanhar o edital de 2019.',
            situacao: 'encerradas',
            fontes: [['Publicações • Prefeitura de Belo Horizonte', 'https://prefeitura.pbh.gov.br/seguranca/oportunidades-de-trabalho/concurso-publico-01-2019']]
        },
        {
            id: 'serranos-001-2026',
            titulo: 'Agente administrativo, auxiliar legislativo e contador',
            orgao: 'Câmara Municipal de Serranos',
            edital: '001/2026',
            cidade: 'Serranos',
            regiao: 'Interior de Minas',
            areas: ['Administração', 'Legislativo'],
            descricao: 'Concurso para três cargos efetivos no Legislativo municipal.',
            vagas: '3 + cadastro de reserva',
            escolaridade: 'Médio e superior',
            inscricoes: ['2026-12-01', '2027-01-04'],
            prova: '2027-01-17',
            fontes: [
                ['Edital e cronograma • Câmara', 'https://camaraserranos.mg.gov.br/concurso-publico-001-2026/'],
                ['Inscrições • Instituto DOM', 'https://www.institutodom.com/informacoes/96/']
            ]
        },
        {
            id: 'paraguacu-01-2026',
            titulo: 'Guarda Civil Municipal, saúde, educação e serviços municipais',
            orgao: 'Prefeitura de Paraguaçu',
            edital: '01/2026',
            cidade: 'Paraguaçu',
            regiao: 'Interior de Minas',
            areas: ['Administração', 'Educação', 'Saúde', 'Segurança pública', 'Serviços municipais'],
            descricao: 'São 10 vagas para Guarda Civil Municipal. Consulte também os cargos de saúde, educação e serviços. A retificação da banca mudou o período de inscrições.',
            vagas: '100 + cadastro de reserva',
            escolaridade: 'Fundamental, médio e superior',
            inscricoes: ['2026-12-28', '2027-01-27'],
            prova: '2027-02-28',
            fontes: [
                ['Edital e retificação • IBDO', 'https://concursos.ibdoprojetos.org.br/informacoes/109'],
                ['Cargos e vagas • Prefeitura', 'https://paraguacu.mg.gov.br/site/paraguacu_abre_concurso_publico_com_100_vagas']
            ]
        },
        {
            id: 'uberlandia-dmae-01-2026',
            titulo: 'Concurso do Departamento de Água e Esgoto',
            orgao: 'DMAE de Uberlândia',
            edital: '01/2026',
            cidade: 'Uberlândia',
            regiao: 'Interior de Minas',
            areas: ['Serviços municipais', 'Tecnologia e engenharia'],
            descricao: 'Gabarito oficial e resultado preliminar da prova objetiva divulgados em 01/12/2026.',
            situacao: 'encerradas',
            fontes: [['Aviso • Diário Oficial de Uberlândia', 'https://diario.uberlandia.mg.gov.br/documento/view/59945/aviso-concurso-publico-edital-012026']]
        }
    ]
};
