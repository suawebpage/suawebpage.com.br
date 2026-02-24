const modelosDB = {
    'negocios-pro': {
        nome: 'Negócios Pro',
        descricao: 'Um modelo profissional e moderno, perfeito para empresas e prestadores de serviços que desejam ter uma presença online forte e confiável.',
        linkDemo: 'modelos/negocios-pro',
        preco: 230,
        imagem: 'assets/img/preview-models/full-preview/negocios-pro.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/negocios-pro.png',
        incluso: [
            'Design responsivo (funciona em celular, tablet e desktop)',
            'Página principal completa',
            'Seção sobre a empresa',
            'Galeria de serviços/produtos',
            'Formulário de contato',
            'Integração com WhatsApp',
            'Google Maps integrado',
            'Otimização básica para SEO',
            'Código limpo e documentado',
            'Instruções de personalização'
        ],
        naoIncluso: [
            'Hospedagem do site (você escolhe onde hospedar)',
            'Registro de domínio',
            'Conteúdo personalizado (textos e imagens)',
            'Sistema de login ou área de membros',
            'E-commerce ou carrinho de compras',
            'Manutenção mensal'
        ]
    },
    
    'restaurante-gourmet': {
        nome: 'Restaurante Gourmet',
        descricao: 'Design elegante e apetitoso, ideal para restaurantes, bares, food trucks e estabelecimentos gastronômicos que querem destacar seus pratos e ambiente.',
        linkDemo: 'modelos/restaurante-gourmet',
        preco: 350,
        imagem: 'assets/img/preview-models/full-preview/restaurante-gourmet.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/restaurante-gourmet.png',
        incluso: [
            'Design responsivo e atraente',
            'Página inicial com galeria de fotos',
            'Cardápio digital completo',
            'Seção "Sobre o Restaurante"',
            'Horário de funcionamento',
            'Integração com WhatsApp para reservas',
            'Google Maps integrado',
            'Galeria de fotos de pratos',
            'Otimização para busca local',
            'Instruções de atualização do cardápio'
        ],
        naoIncluso: [
            'Hospedagem e domínio',
            'Fotos profissionais dos pratos',
            'Sistema de delivery online',
            'Sistema de reservas automatizado',
            'Pagamento online',
            'Atualização mensal do cardápio'
        ]
    },
    
    'eventos-premium': {
        nome: 'Eventos Premium',
        descricao: 'Perfeito para casamentos, festas de 15 anos, formaturas e eventos especiais. Design romântico e elegante que encanta seus convidados.',
        linkDemo: 'modelos/eventos-premium',
        preco: 200,
        imagem: 'assets/img/preview-models/full-preview/eventos-premium.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/eventos-premium.png',
        incluso: [
            'Design responsivo e romântico',
            'Countdown para o grande dia',
            'Galeria de fotos do casal/evento',
            'Informações sobre local e horário',
            'Lista de presentes integrada',
            'Confirmação de presença online',
            'Google Maps do local',
            'Seção "Nossa História"',
            'Música de fundo (opcional)',
            'Fácil personalização de cores e fotos'
        ],
        naoIncluso: [
            'Hospedagem e domínio',
            'Fotos profissionais do casal',
            'Gestão de lista de convidados',
            'Sistema de pagamento de presentes',
            'Envio automático de convites',
            'Suporte durante o evento'
        ]
    },
    
    'juridico-essencial': {
        nome: 'Jurídico Essencial',
        descricao: 'Design profissional e confiável para advogados, escritórios de advocacia e profissionais do direito. Transmite seriedade e credibilidade.',
        linkDemo: 'modelos/juridico-essencial',
        preco: 300,
        imagem: 'assets/img/preview-models/full-preview/juridico-essencial.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/juridico-essencial.png',
        incluso: [
            'Design profissional e sóbrio',
            'Página sobre o escritório/advogado',
            'Áreas de atuação detalhadas',
            'Seção de artigos/blog jurídico',
            'Formulário de contato',
            'Integração com WhatsApp',
            'Depoimentos de clientes',
            'Certificações e credenciais',
            'Otimização para SEO jurídico',
            'LGPD compliance básico'
        ],
        naoIncluso: [
            'Hospedagem e domínio',
            'Conteúdo jurídico especializado',
            'Sistema de agendamento de consultas',
            'Área de cliente com login',
            'Gestão de processos',
            'Consultoria jurídica digital'
        ]
    },
    
    'portfolio-criativo': {
        nome: 'Portfólio Criativo',
        descricao: 'Mostre seu trabalho com estilo e elegância. Perfeito para fotógrafos, designers, artistas e profissionais criativos.',
        linkDemo: 'modelos/portfolio-criativo',
        preco: 250,
        imagem: 'assets/img/preview-models/full-preview/portfolio-criativo.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/portfolio-criativo.png',
        incluso: [
            'Design minimalista e elegante',
            'Galeria de projetos em grid',
            'Página sobre você',
            'Seção de habilidades',
            'Depoimentos de clientes',
            'Formulário de contato',
            'Links para redes sociais',
            'Download de CV/currículo',
            'Otimização de imagens',
            'Responsivo e rápido'
        ],
        naoIncluso: [
            'Hospedagem e domínio',
            'Tratamento de imagens',
            'Criação de conteúdo',
            'Sistema de blog',
            'Loja online de produtos',
            'Área de cliente'
        ]
    },
    
    'saude-bemestar': {
        nome: 'Saúde & Bem-estar',
        descricao: 'Design clean e profissional para clínicas, consultórios, psicólogos, nutricionistas e profissionais da saúde.',
        linkDemo: 'modelos/saude-bemestar',
        preco: 200,
        imagem: 'assets/img/preview-models/full-preview/saude-bemestar.png',
        imgThumbnail: 'assets/img/preview-models/thumbnails/saude-bemestar.png',
        incluso: [
            'Design clean e tranquilizador',
            'Página sobre o profissional/clínica',
            'Serviços oferecidos',
            'Informações sobre convênios',
            'Formulário de agendamento',
            'Integração com WhatsApp',
            'Google Maps integrado',
            'Depoimentos de pacientes',
            'Blog de saúde (opcional)',
            'LGPD compliance para dados de saúde'
        ],
        naoIncluso: [
            'Hospedagem e domínio',
            'Sistema de prontuário eletrônico',
            'Agendamento online automatizado',
            'Telemedicina/consultas online',
            'Pagamento online',
            'Gestão de convênios'
        ]
    }
};

(function () {
    const grid = document.getElementById('modelos-grid');
    if (!grid) return;

    const keys = Object.keys(modelosDB);
    if (keys.length === 0) return;

    keys.forEach(function (slug) {
        const modelo = modelosDB[slug];

        // Usa imgThumbnail se existir, senão imagem principal, senão placeholder
        const imgSrc = modelo.imgThumbnail || modelo.imagem || ('https://placehold.co/600x400/1e293b/94a3b8?text=' + encodeURIComponent(modelo.nome));
        const imgAlt = 'Modelo ' + modelo.nome;

        const card = document.createElement('div');
        card.className = 'modelo-card';

        card.innerHTML =
            '<div class="modelo-imagem">' +
                '<img src="' + imgSrc + '" alt="' + imgAlt + '">' +
            '</div>' +
            '<div class="modelo-info">' +
                '<h3>' + modelo.nome + '</h3>' +
                '<p class="modelo-descricao">' + modelo.descricao + '</p>' +
                '<div class="modelo-preco">' +
                    '<span class="preco-valor"> Apartir de R$ ' + 297 + '</span>' +
                '</div>' +
                '<a href="detalhes.html?modelo=' + slug + '" class="btn-modelo">Ver Detalhes</a>' +
            '</div>';

        grid.appendChild(card);
    });
}());
