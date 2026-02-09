/* ============================================
   SCRIPT DA PÁGINA DE DETALHES
   ============================================
   Carrega informações dinâmicas do modelo
   baseado no parâmetro da URL
   ============================================ */

// Banco de dados dos modelos
// IMPORTANTE: Para adicionar novos modelos, basta adicionar um objeto aqui
const modelosDB = {
    'negocios-pro': {
        nome: 'Negócios Pro',
        descricao: 'Um modelo profissional e moderno, perfeito para empresas e prestadores de serviços que desejam ter uma presença online forte e confiável.',
        preco: 497,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Negócios+Pro',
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
        preco: 597,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Restaurante+Gourmet',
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
        preco: 447,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Eventos+Premium',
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
        preco: 547,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Jurídico+Essencial',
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
        preco: 397,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Portfólio+Criativo',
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
        preco: 547,
        imagem: 'https://placehold.co/800x600/1e293b/94a3b8?text=Saúde+%26+Bem-estar',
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


// ========================================
// CARREGA INFORMAÇÕES DO MODELO
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Pega o parâmetro 'modelo' da URL
    const urlParams = new URLSearchParams(window.location.search);
    const modeloId = urlParams.get('modelo');
    
    // Se não encontrar o modelo na URL, usa o primeiro como padrão
    const modelo = modelosDB[modeloId] || modelosDB['negocios-pro'];
    
    // Atualiza o título da página
    document.title = `${modelo.nome} - SuaWebPage`;
    
    // Atualiza os elementos da página
    document.getElementById('modelo-nome').textContent = modelo.nome;
    document.getElementById('modelo-descricao').textContent = modelo.descricao;
    document.getElementById('modelo-preco').textContent = formatarPreco(modelo.preco);
    document.getElementById('modelo-preview').src = modelo.imagem;
    document.getElementById('modelo-preview').alt = `Preview ${modelo.nome}`;
    
    // Atualiza lista do que está incluso
    const listaIncluso = document.querySelector('.lista-incluso');
    listaIncluso.innerHTML = '';
    modelo.incluso.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listaIncluso.appendChild(li);
    });
    
    // Atualiza lista do que NÃO está incluso
    const listaNaoIncluso = document.querySelector('.lista-nao-incluso');
    listaNaoIncluso.innerHTML = '';
    modelo.naoIncluso.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listaNaoIncluso.appendChild(li);
    });
    
    // Atualiza link do WhatsApp
    const btnWhatsApp = document.getElementById('btn-whatsapp-modelo');
    const mensagemWhatsApp = `Olá! Tenho interesse no modelo *${modelo.nome}* (R$ ${modelo.preco}).`;
    btnWhatsApp.href = criarLinkWhatsApp('5511999999999', mensagemWhatsApp);
    
    
    // ========================================
    // ANIMAÇÃO DE ENTRADA
    // ========================================
    setTimeout(() => {
        document.querySelector('.detalhes-imagem').style.opacity = '1';
        document.querySelector('.detalhes-imagem').style.transform = 'translateY(0)';
    }, 100);
    
    // Aplica estilo inicial
    const detalhesImagem = document.querySelector('.detalhes-imagem');
    detalhesImagem.style.opacity = '0';
    detalhesImagem.style.transform = 'translateY(30px)';
    detalhesImagem.style.transition = 'all 0.6s ease';
});


// ========================================
// FUNÇÕES UTILITÁRIAS
// ========================================

function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function criarLinkWhatsApp(numero, mensagem) {
    const numeroLimpo = numero.replace(/\D/g, '');
    const mensagemEncoded = encodeURIComponent(mensagem);
    return `https://wa.me/${numeroLimpo}?text=${mensagemEncoded}`;
}


/* ============================================
   COMO ADICIONAR NOVOS MODELOS
   ============================================
   
   1. Adicione um novo objeto em modelosDB seguindo a estrutura:
   
   'id-do-modelo': {
       nome: 'Nome do Modelo',
       descricao: 'Descrição completa...',
       preco: 500,
       imagem: 'URL da imagem',
       incluso: ['item 1', 'item 2', ...],
       naoIncluso: ['item 1', 'item 2', ...]
   }
   
   2. Crie um card em modelos.html com:
      - href="detalhes.html?modelo=id-do-modelo"
   
   3. Pronto! O sistema carrega automaticamente.
   
   ============================================ */
