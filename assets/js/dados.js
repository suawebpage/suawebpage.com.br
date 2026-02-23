const DADOS = {

  empresa: {
    nome: "Studio Belle",
    slogan: "Beleza que transforma, cuidado que permanece.",
    logo: "Studio Belle",
    cor: "#C8FF47",
    whatsapp: "5511998887766",
    email: "contato@studiobelle.com.br",
    instagram: "@studiobelle"
  },

  hero: {
    tag: "✦ Clínica de Estética em São Paulo",
    titulo: "O cuidado que você merece, <em>pertinho de você.</em>",
    subtitulo: "Tratamentos estéticos personalizados com profissionais certificadas, ambiente acolhedor e resultados que falam por si.",
    cta: "Agendar meu horário",
    cta2: "Ver tratamentos",
    badge: "⭐ 4.9 no Google · +480 avaliações",
    nota: "Atendimento de segunda a sábado · Sem fila de espera"
  },

  logos: {
    label: "Parceiros e certificações",
    itens: ["ANVISA", "ABIHPEC", "Sociedade Brasileira de Estética", "SEBRAE", "ABRAPE"]
  },

  metricas: [
    { numero: "8", label: "Anos de experiência" },
    { numero: "3200", label: "Clientes atendidas" },
    { numero: "4.9", label: "Avaliação no Google ★" },
    { numero: "18", label: "Tratamentos disponíveis" }
  ],

  beneficios: {
    label: "Por que nos escolher",
    titulo: "Mais do que estética — é autocuidado de verdade.",
    subtitulo: "Cada detalhe do Studio Belle foi pensado para que você se sinta à vontade, segura e radiante.",
    itens: [
      {
        icone: "✦",
        titulo: "Profissionais certificadas",
        desc: "Nossa equipe é formada por esteticistas e biomédicas com certificações atualizadas e anos de prática clínica."
      },
      {
        icone: "📍",
        titulo: "Localização privilegiada",
        desc: "No coração do Itaim Bibi, com fácil acesso por metrô, ônibus e estacionamento conveniado a 50m."
      },
      {
        icone: "💆",
        titulo: "Atendimento humanizado",
        desc: "Cada consulta começa com uma avaliação personalizada. Aqui você não é mais um número na fila."
      },
      {
        icone: "✅",
        titulo: "Resultados com garantia",
        desc: "Se você não ficar satisfeita com o resultado do procedimento, repetimos sem custo adicional. Simples assim."
      }
    ]
  },

  processo: {
    label: "Como funciona",
    titulo: "Do agendamento ao resultado em 4 passos",
    subtitulo: "Simples, transparente e sem burocracia. Você cuida de você, a gente cuida do resto.",
    passos: [
      {
        titulo: "Agende pelo WhatsApp",
        desc: "Entre em contato, escolha o tratamento e a data. Confirmamos em até 30 minutos, sem enrolação."
      },
      {
        titulo: "Chegue e seja acolhida",
        desc: "Ambiente climatizado, chá de boas-vindas e profissional dedicada exclusivamente a você no horário marcado."
      },
      {
        titulo: "Realize seu tratamento",
        desc: "Procedimento realizado com protocolos clínicos atualizados, produtos premium e todo o cuidado que você merece."
      },
      {
        titulo: "Acompanhamento pós-sessão",
        desc: "Enviamos orientações de cuidados por WhatsApp e entramos em contato para saber como você está."
      }
    ]
  },

  depoimentos: {
    label: "O que dizem nossas clientes",
    titulo: "Resultados reais, palavras reais.",
    itens: [
      {
        texto: "Fiz drenagem linfática por 8 sessões e a diferença foi incrível. As meninas são super atenciosas, o ambiente é lindo e me sinto em paz cada vez que entro. Não troco por nada!",
        nome: "Camila Ferreira",
        cargo: "Cliente há 2 anos · Drenagem Linfática",
        iniciais: "CF",
        estrelas: 5
      },
      {
        texto: "Tinha muito receio de fazer limpeza de pele porque sempre machucavam muito. Aqui foi completamente diferente — saí renovada e sem nenhum desconforto. Já indiquei para todas as minhas amigas.",
        nome: "Renata Oliveira",
        cargo: "Cliente há 1 ano · Limpeza de Pele",
        iniciais: "RO",
        estrelas: 5
      },
      {
        texto: "Atendimento nota 10 do início ao fim. A esteticista explicou tudo antes de começar, fiquei tranquila e o resultado do peeling ficou além do que eu esperava. Voltarei com certeza!",
        nome: "Juliana Moraes",
        cargo: "Cliente nova · Peeling Químico",
        iniciais: "JM",
        estrelas: 5
      }
    ]
  },

  precos: {
    label: "Nossos planos",
    titulo: "Invista em você",
    subtitulo: "Pacotes pensados para diferentes rotinas e objetivos.",
    planos: [
      {
        nome: "Avulso",
        valor: "A partir de R$120",
        periodo: "por sessão",
        desc: "Para quem quer experimentar sem compromisso.",
        destaque: false,
        badge: null,
        itens: [
          { texto: "1 sessão do tratamento escolhido", incluso: true },
          { texto: "Avaliação inicial gratuita", incluso: true },
          { texto: "Orientações pós-sessão", incluso: true },
          { texto: "Desconto em pacotes", incluso: false }
        ],
        cta: "Agendar sessão",
        cta_link: "https://wa.me/5511998887766"
      },
      {
        nome: "Pacote",
        valor: "A partir de R$390",
        periodo: "por pacote de 4",
        desc: "Para resultados consistentes e duradouros.",
        destaque: true,
        badge: "Mais escolhido",
        itens: [
          { texto: "4 sessões do tratamento escolhido", incluso: true },
          { texto: "Avaliação inicial gratuita", incluso: true },
          { texto: "Orientações pós-sessão", incluso: true },
          { texto: "15% de desconto por sessão", incluso: true }
        ],
        cta: "Quero esse pacote",
        cta_link: "https://wa.me/5511998887766"
      }
    ]
  },

  catalogo: {
    label: "Catálogo",
    titulo: "Nossos produtos",
    subtitulo: "",
    categorias: ["Todos"],
    produtos: []
  },

  cardapio: {
    label: "Cardápio",
    titulo: "Nosso cardápio",
    subtitulo: "",
    categorias: ["Todos"],
    itens: []
  },

  portfolio: {
    label: "Portfólio",
    titulo: "Nossos trabalhos",
    subtitulo: "",
    categorias: ["Todos"],
    itens: []
  },

  faq: {
    label: "Dúvidas frequentes",
    titulo: "Tudo que você quer saber antes de vir.",
    itens: [
      {
        pergunta: "Quais são os horários de funcionamento?",
        resposta: "Atendemos de segunda a sexta das 9h às 20h e aos sábados das 9h às 17h. Não atendemos domingos e feriados. Agendamentos são obrigatórios — não realizamos atendimento por ordem de chegada."
      },
      {
        pergunta: "Tem estacionamento próximo?",
        resposta: "Sim! Temos convênio com o estacionamento Garden Park, a apenas 50 metros da clínica. Apresente seu comprovante de atendimento na recepção para obter 1h gratuita. Também há fácil acesso pela Estação Itaim (Linha 5-Lilás), a 4 minutos a pé."
      },
      {
        pergunta: "Quais formas de pagamento vocês aceitam?",
        resposta: "Aceitamos Pix (com 5% de desconto), dinheiro, todos os cartões de débito e crédito (Visa, Mastercard, Elo, Amex) e parcelamos pacotes em até 6x sem juros no cartão."
      },
      {
        pergunta: "Como faço para agendar meu horário?",
        resposta: "O agendamento é feito pelo nosso WhatsApp (link no topo da página), de forma rápida e sem burocracia. Informe o tratamento desejado, seu nome e a data preferida. Confirmamos em até 30 minutos durante o horário de atendimento."
      },
      {
        pergunta: "Preciso preparar algo antes do procedimento?",
        resposta: "Depende do tratamento. Para limpeza de pele, evite esfoliantes 3 dias antes. Para drenagem, venha bem hidratada. Após o agendamento, enviamos um guia completo de preparo por WhatsApp — você receberá tudo explicadinho antes da sua sessão."
      }
    ]
  },

  cta: {
    titulo: "Agende hoje — vagas limitadas por dia.",
    subtitulo: "Garantimos horário exclusivo para você. Não compartilhamos atendimentos. Quando a vaga vai, vai.",
    btn: "Quero meu horário agora",
    btn_link: "https://wa.me/5511998887766",
    garantia: "🔒 Cancelamento gratuito com até 24h de antecedência"
  },

  contato: {
    label: "Fale com a gente",
    titulo: "Estamos prontas para te atender.",
    subtitulo: "Prefere ligar, mandar mensagem ou aparecer pessoalmente? Escolha o jeito mais fácil para você.",
    itens: [
      { icone: "📍", texto: "Rua Joaquim Floriano, 414 — Itaim Bibi, São Paulo - SP" },
      { icone: "📱", texto: "(11) 99888-7766 (WhatsApp)" },
      { icone: "📸", texto: "@studiobelle" },
      { icone: "🕐", texto: "Seg–Sex: 9h às 20h | Sábado: 9h às 17h" }
    ],
    form_opcoes: [
      "Quero agendar",
      "Tirar uma dúvida",
      "Saber os preços",
      "Outro assunto"
    ],
    destino: "whatsapp"
  },

  footer: {
    descricao: "Clínica de estética especializada em tratamentos faciais e corporais. Cuidado real, resultado visível.",
    copyright: "© 2025 Studio Belle. Todos os direitos reservados.",
    links: [
      { texto: "Benefícios", href: "#beneficios" },
      { texto: "Como funciona", href: "#processo" },
      { texto: "Depoimentos", href: "#depoimentos" },
      { texto: "FAQ", href: "#faq" },
      { texto: "Contato", href: "#contato" }
    ],
    social: [
      { texto: "Instagram", href: "https://instagram.com/studiobelle" },
      { texto: "WhatsApp", href: "https://wa.me/5511998887766" }
    ]
  },

  secoes: {
    logos: false,
    metricas: true,
    beneficios: true,
    processo: true,
    depoimentos: true,
    precos: false,
    catalogo: false,
    cardapio: false,
    portfolio: false,
    faq: true,
    cta: true,
    contato: true
  }

};