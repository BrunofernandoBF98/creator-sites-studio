/* ==========================================================================
   SINGLE SOURCE OF TRUTH — FICTIONAL DEMO CREATOR DATA
   Persona 100% fictícia ("Clara Motta") criada exclusivamente como modelo
   padrão de apresentação comercial. Para entregar a um cliente real, basta
   atualizar este arquivo e escolher o tema visual.
   ========================================================================== */

window.CREATOR_DATA = {
  isDemo: true,
  demoBadge: "Modelo Demonstrativo · Perfil Fictício",
  updatedAt: "Atualizado em Dezembro/2026",

  profile: {
    name: "Clara Motta",
    firstName: "Clara",
    handle: "@claramotta",
    role: "Influenciadora Digital & UGC Creator",
    shortRole: "Beleza, Skincare & Lifestyle",
    city: "São Paulo, SP",
    regionAvailability: "Atendimento nacional (envio de produtos) e presencial em SP/RJ",
    headlineStart: "Sua marca na rotina real de quem",
    headlineAccent: "gera desejo e converte.",
    subheadline:
      "Conteúdo autêntico de beleza, skincare e lifestyle para campanhas de influência e anúncios UGC que param o scroll, constroem confiança e aceleram vendas.",
    shortBio:
      "Criadora de conteúdo e comunicadora baseada em São Paulo. Há 5 anos conectando marcas de beleza, bem-estar e moda a uma comunidade altamente engajada — com direção criativa, roteiro orientado a retenção e estética editorial pronta para orgânico ou mídia paga.",
    extendedBio:
      "Comecei compartilhando rotinas reais de autocuidado com olhar crítico sobre fórmulas, texturas e custo-benefício. Hoje atuo em duas frentes estratégicas: campanhas de influência no meu ecossistema (Instagram, TikTok e YouTube Shorts) e produção UGC sob medida para times de performance em Meta Ads e TikTok Ads.",
    milestones: [
      { value: "2021", label: "criando conteúdo profissional" },
      { value: "+68", label: "campanhas e marcas atendidas" },
      { value: "5–7 dias", label: "prazo médio após receber produto" },
      { value: "100%", label: "emissão de NF-e e contrato formal" }
    ],
    journey: [
      "Beleza & Skincare",
      "Haircare",
      "Moda & Acessórios",
      "Wellness & Rotina",
      "UGC Performance Ads"
    ]
  },

  contact: {
    whatsappNumber: "5511999990000",
    whatsappDisplay: "(11) 99999-0000",
    email: "comercial@claramotta.com.br",
    pressEmail: "assessoria@claramotta.com.br",
    agency: "Motta Talent & Studio (CNPJ ativo)",
    instagramUrl: "https://instagram.com",
    tiktokUrl: "https://tiktok.com",
    youtubeUrl: "https://youtube.com",
    linkedinUrl: "https://linkedin.com",
    responseSla: "Retorno comercial em até 4h úteis"
  },

  socials: [
    {
      network: "Instagram",
      handle: "@claramotta",
      followers: "148 mil",
      followersRaw: 148000,
      avgReach: "1,4M / mês",
      engagement: "4,8%",
      highlight: "Média de 42 mil views por Reels e 18 mil views em Stories"
    },
    {
      network: "TikTok",
      handle: "@claramotta",
      followers: "215 mil",
      followersRaw: 215000,
      avgReach: "2,9M / mês",
      engagement: "6,2%",
      highlight: "Retenção média de 3s acima de 68% em reviews e rotinas"
    },
    {
      network: "YouTube Shorts",
      handle: "Clara Motta",
      followers: "44 mil",
      followersRaw: 44000,
      avgReach: "480 mil / mês",
      engagement: "5,1%",
      highlight: "Buscas recorrentes por resenhas de skincare e achadinhos"
    }
  ],

  aggregateMetrics: {
    totalFollowers: "407 mil+",
    monthlyViews: "4,7M+",
    avgEngagement: "5,4%",
    avgCtr: "3,6%",
    returningBrands: "72%",
    avgRoasUgc: "3,4x"
  },

  demographics: {
    gender: [
      { label: "Mulheres", pct: 86 },
      { label: "Homens", pct: 14 }
    ],
    ages: [
      { label: "18–24 anos", pct: 24 },
      { label: "25–34 anos", pct: 46 },
      { label: "35–44 anos", pct: 21 },
      { label: "45+ anos", pct: 9 }
    ],
    locations: [
      { label: "São Paulo (SP)", pct: 34 },
      { label: "Rio de Janeiro (RJ)", pct: 16 },
      { label: "Minas Gerais (MG)", pct: 11 },
      { label: "Sul (PR / SC / RS)", pct: 19 },
      { label: "Nordeste & Outros", pct: 20 }
    ],
    audienceProfile:
      "Público majoritariamente feminino (86%), classes A/B/B+, 25–44 anos com alto poder de decisão de compra em beleza, autocuidado, casa e moda acessível-premium."
  },

  // Marcas 100% fictícias para apresentação comercial sem risco de uso indevido de marca
  brands: [
    { name: "LUMIÈRE DERM", category: "Dermocosméticos", style: "serif" },
    { name: "SOLARÉ BEAUTY", category: "Maquiagem", style: "spaced" },
    { name: "ATELIER VÉRA", category: "Moda & Linho", style: "italic" },
    { name: "BOTÂNICA RIO", category: "Haircare Natural", style: "caps" },
    { name: "NÉCTAR LAB", category: "Skincare Clean", style: "minimal" },
    { name: "KORA WELLNESS", category: "Suplementos", style: "bold" },
    { name: "MAISON AURA", category: "Perfumaria", style: "serif" },
    { name: "TERRA & LINHO", category: "Casa & Decor", style: "spaced" },
    { name: "VELA STUDIO", category: "Acessórios", style: "italic" },
    { name: "MUSE COSMÉTICOS", category: "Body Care", style: "caps" }
  ],

  portfolioVideos: [
    {
      id: "vid-skincare-01",
      category: "skincare",
      categoryLabel: "Skincare",
      format: "Hook · Problema & Solução",
      brand: "Lumière Derm",
      title: "Sérum Vitamina C 15% — Rotina da manhã",
      duration: "0:32",
      image: "../assets/ugc-skincare.jpg",
      featured: true,
      kpi: "3,9% CTR · 3,8x ROAS",
      objective: "Criativo UGC para Meta Ads (topo e meio de funil)",
      scriptBreakdown: [
        { time: "00–03s", stage: "Gancho visual", text: "Close na textura do sérum com quebra de objeção sobre pele oleosa." },
        { time: "04–22s", stage: "Demonstração real", text: "Aplicação em luz natural mostrando absorção imediata e viço." },
        { time: "23–32s", stage: "Prova + CTA", text: "Comparativo após 14 dias e chamada direta para oferta com cupom." }
      ]
    },
    {
      id: "vid-haircare-01",
      category: "haircare",
      categoryLabel: "Haircare",
      format: "Review & Textura",
      brand: "Botânica Rio",
      title: "Óleo Reparador de Brilho — Teste real",
      duration: "0:28",
      image: "../assets/ugc-haircare.jpg",
      featured: true,
      kpi: "184 mil views · 71% retenção 3s",
      objective: "Publi Reels + Collab no perfil e Spark Ads",
      scriptBreakdown: [
        { time: "00–03s", stage: "Gancho sensorial", text: "Movimento de brilho no sol natural sem filtro ou ring light." },
        { time: "04–19s", stage: "Benefício prático", text: "2 gotas nas pontas secas sem pesar — foco em praticidade diária." },
        { time: "20–28s", stage: "Conversão", text: "Direcionamento para link na bio com cupom CLARA15." }
      ]
    },
    {
      id: "vid-unboxing-01",
      category: "unboxing",
      categoryLabel: "Unboxing & Lifestyle",
      format: "Unboxing Estético ASMR",
      brand: "Maison Aura",
      title: "Kit Lançamento Eau de Parfum — Unboxing",
      duration: "0:24",
      image: "../assets/ugc-unboxing.jpg",
      featured: true,
      kpi: "4,4% CTR · +1.240 cliques",
      objective: "Lançamento de edição limitada + anúncios de remarketing",
      scriptBreakdown: [
        { time: "00–03s", stage: "Abertura tátil", text: "Som nítido da caixa magnética abrindo em luz da manhã." },
        { time: "04–16s", stage: "Detalhe editorial", text: "Macro dos frascos, notas olfativas e sensação de presente." },
        { time: "17–24s", stage: "Urgência suave", text: "Destaque para tiragem limitada e link direto da coleção." }
      ]
    },
    {
      id: "vid-makeup-01",
      category: "maquiagem",
      categoryLabel: "Maquiagem",
      format: "GRWM · Conversão",
      brand: "Solaré Beauty",
      title: "Lip Oil Terracota — Efeito espelhado",
      duration: "0:35",
      image: "../assets/ugc-makeup.jpg",
      featured: false,
      kpi: "260 mil views · 6,4% ER",
      objective: "Viralização orgânica no TikTok + Reels",
      scriptBreakdown: [
        { time: "00–03s", stage: "Antes & Depois", text: "Aplicação em tempo real mostrando pigmentação na 1ª passada." },
        { time: "04–25s", stage: "Storytelling", text: "Por que substituiu gloss pegajoso na bolsa de trabalho." },
        { time: "26–35s", stage: "Interação", text: "Enquete nos comentários para impulsionar entrega orgânica." }
      ]
    },
    {
      id: "vid-fashion-01",
      category: "moda",
      categoryLabel: "Moda & Acessórios",
      format: "Lookbook · 3 Formas de Usar",
      brand: "Atelier Véra",
      title: "Conjunto Linho Areia — Do trabalho ao jantar",
      duration: "0:41",
      image: "../assets/ugc-fashion.jpg",
      featured: false,
      kpi: "96 mil views · 3.100 salvamentos",
      objective: "Campanha de coleção cápsula + Stories com links",
      scriptBreakdown: [
        { time: "00–03s", stage: "Transição dinâmica", text: "Corte seco apresentando caimento do linho em movimento." },
        { time: "04–30s", stage: "Versatilidade", text: "3 composições completas com acessórios e bolsa." },
        { time: "31–41s", stage: "Cupom & Guia", text: "Medidas de referência (P/38) para reduzir dúvida de compra." }
      ]
    },
    {
      id: "vid-wellness-01",
      category: "wellness",
      categoryLabel: "Wellness",
      format: "Vlog Rotina Real · POV",
      brand: "Kora Wellness",
      title: "Ritual Matcha + Colágeno — Manhã produtiva",
      duration: "0:30",
      image: "../assets/ugc-wellness.jpg",
      featured: false,
      kpi: "3,2x ROAS · -38% CPA",
      objective: "Pacote recorrente mensal (4 criativos UGC/mês)",
      scriptBreakdown: [
        { time: "00–03s", stage: "POV Relatable", text: "Preparo estético com gelo e textura cremosa em 2 segundos." },
        { time: "04–21s", stage: "Benefício claro", text: "Energia limpa sem pico de ansiedade durante gravações." },
        { time: "22–30s", stage: "Oferta assinatura", text: "Chamada para kit inicial com frete grátis." }
      ]
    }
  ],

  caseStudies: [
    {
      brand: "Lumière Derm",
      campaign: "Lançamento Sérum Vitamina C (UGC + Whitelisting 90d)",
      format: "3 Vídeos UGC + 2 Variações de Gancho + Dark Post",
      summary:
        "Criamos 3 ângulos distintos (objeção de pele oleosa, rotina express e comparativo 14 dias) rodando simultaneamente em Meta Ads e Reels Collab.",
      metrics: [
        { value: "3,8x", label: "ROAS em mídia paga" },
        { value: "3,9%", label: "CTR médio (2,4x benchmark)" },
        { value: "-42%", label: "Redução no CPA" }
      ],
      image: "../assets/ugc-skincare.jpg"
    },
    {
      brand: "Atelier Véra",
      campaign: "Coleção Cápsula Linho Solar (Influência + Stories)",
      format: "1 Reels Collab + 2 Combos de Stories + Link Rastreável",
      summary:
        "Apresentação prática de caimento e medidas reais com provador transparente, gerando alto volume de salvamentos e esgotamento da grade P/M em 48h.",
      metrics: [
        { value: "142k", label: "Alcance orgânico total" },
        { value: "4.820", label: "Cliques qualificados no link" },
        { value: "R$ 38,4k", label: "Vendas atribuídas ao cupom" }
      ],
      image: "../assets/ugc-fashion.jpg"
    },
    {
      brand: "Kora Wellness",
      campaign: "Contrato Trimestral de Performance (12 Criativos UGC)",
      format: "4 Vídeos/mês + Fotos de Produto + Direitos Spark Ads",
      summary:
        "Produção mensal contínua testando novos hooks a cada 15 dias para evitar fadiga de criativo nas campanhas de aquisição da marca.",
      metrics: [
        { value: "680k+", label: "Visualizações qualificadas" },
        { value: "74%", label: "Retenção nos 3s iniciais" },
        { value: "3,2x", label: "Retorno médio no trimestre" }
      ],
      image: "../assets/ugc-wellness.jpg"
    }
  ],

  testimonials: [
    {
      quote:
        "Os criativos da Clara foram os campeões da nossa conta de anúncios por 11 semanas seguidas. Roteiro afiado, entrega antes do prazo e zero retrabalho.",
      author: "Mariana Silveira",
      role: "Head de Growth · Lumière Derm"
    },
    {
      quote:
        "Além da estética impecável, a Clara tem postura executiva: responde rápido, cumpre briefing à risca, emite NF-e no mesmo dia e entrega métricas reais.",
      author: "Rafael Tavares",
      role: "Diretor de Influência · Agência Vértice"
    },
    {
      quote:
        "Nosso melhor custo por clique em campanhas de coleção veio do provador dela. A audiência confia de verdade no que ela recomenda.",
      author: "Beatriz Nogueira",
      role: "Fundadora · Atelier Véra"
    }
  ],

  gallery: [
    { src: "../assets/hero-portrait.jpg", caption: "Editorial Studio · Beleza & Retrato", tag: "Retrato" },
    { src: "../assets/ugc-skincare.jpg", caption: "Skincare Luz Natural · Textura & Pele", tag: "Skincare" },
    { src: "../assets/ugc-fashion.jpg", caption: "Moda & Linho · Golden Hour SP", tag: "Fashion" },
    { src: "../assets/ugc-unboxing.jpg", caption: "Unboxing Estético · Produto & Detalhe", tag: "Produto" },
    { src: "../assets/about-lifestyle.jpg", caption: "Bastidores · Estúdio & Produção", tag: "Bastidores" },
    { src: "../assets/ugc-haircare.jpg", caption: "Haircare · Brilho & Movimento", tag: "Haircare" },
    { src: "../assets/ugc-wellness.jpg", caption: "Wellness · Rotina & Lifestyle", tag: "Lifestyle" },
    { src: "../assets/ugc-makeup.jpg", caption: "Beauty Macro · Cor & Acabamento", tag: "Maquiagem" }
  ],

  process: [
    {
      step: "01",
      tag: "Briefing & Alinhamento",
      title: "Objetivo, produto e público.",
      desc: "Recebemos o briefing, alinhamos KPIs (alcance, cliques ou vendas), prazos, exclusividade e contrato formal."
    },
    {
      step: "02",
      tag: "Roteiro & Gancho",
      title: "Aprovação antes de gravar.",
      desc: "Envio do roteiro completo com ganchos de 3 segundos, falas-chave e referências visuais para validação da marca."
    },
    {
      step: "03",
      tag: "Produção & Edição",
      title: "Captação 4K, áudio limpo e ritmo.",
      desc: "Gravação em luz natural/estúdio, edição nativa para retenção, tratamento de cor e legendas (com opção sem legenda para ads)."
    },
    {
      step: "04",
      tag: "Entrega & Relatório",
      title: "Arquivos prontos + métricas.",
      desc: "Entrega em até 5–7 dias úteis via Drive em alta definição. Em campanhas de influência, envio de relatório em 7 dias."
    }
  ],

  packages: [
    {
      id: "ugc-start",
      badge: "Pacote 01 · UGC",
      name: "UGC Essencial",
      price: "R$ 650",
      priceNum: 650,
      unitNote: "Ideal para testar criativos",
      featured: false,
      deliverables: [
        "1 vídeo UGC vertical (15s–45s) em 4K",
        "2 opções de gancho inicial (3s)",
        "2 fotos de produto em alta resolução",
        "Uso orgânico vitalício + 30 dias tráfego pago"
      ]
    },
    {
      id: "ugc-growth",
      badge: "Mais Contratado · Performance",
      name: "Pack UGC Performance",
      price: "R$ 1.690",
      priceNum: 1690,
      unitNote: "R$ 563 por vídeo (economia de 13%)",
      featured: true,
      deliverables: [
        "3 vídeos UGC com ângulos distintos",
        "6 variações de gancho para teste A/B",
        "4 fotos editoriais de capa/anúncio",
        "Uso em mídia paga por 90 dias incluso",
        "1 rodada de ajuste fino sem custo"
      ]
    },
    {
      id: "publi-combo",
      badge: "Pacote 03 · Influência",
      name: "Combo Publi & Collab",
      price: "R$ 2.400",
      priceNum: 2400,
      unitNote: "Postagem nos canais da Clara",
      featured: false,
      deliverables: [
        "1 Reels em Collab (Instagram) + espelho TikTok",
        "1 sequência de 4 Stories com link e cupom",
        "Relatório completo de métricas em 7 dias",
        "Liberação de impulsionamento (30 dias)"
      ]
    },
    {
      id: "embaixadoria",
      badge: "Pacote 04 · Recorrente",
      name: "Parceria Mensal / 360°",
      price: "Sob consulta",
      priceNum: 4500,
      unitNote: "A partir de R$ 4.500 / mês",
      featured: false,
      deliverables: [
        "2 Reels + 3 combos de Stories/mês",
        "4 criativos UGC dedicados para Ads",
        "Exclusividade de categoria negociada",
        "Direito de whitelisting contínuo no período"
      ]
    }
  ],

  addons: [
    { item: "Whitelisting / Dark Post (30 dias extras)", price: "+ 25% do cachê" },
    { item: "Whitelisting / Mídia Paga (90 dias)", price: "+ 50% do cachê" },
    { item: "Arquivos brutos (Raw Footage sem edição)", price: "+ R$ 350 / vídeo" },
    { item: "Exclusividade de segmento (30 dias)", price: "+ 30% do cachê" },
    { item: "Entrega Expressa (até 72h úteis)", price: "+ R$ 300" },
    { item: "Presença VIP / Evento / Workshop (SP)", price: "A partir de R$ 2.800" }
  ],

  legalCompliance: [
    {
      title: "CNPJ & Nota Fiscal (NF-e)",
      detail: "Empresa regularizada (CNAE publicidade/produção) com emissão imediata de NF-e e dados bancários PJ."
    },
    {
      title: "Contrato Formal & Cessão",
      detail: "Assinatura digital (DocuSign/Clicksign) com escopo, prazos, direitos de imagem e cláusula de confidencialidade."
    },
    {
      title: "Direitos de Uso Transparentes",
      detail: "Separação clara entre uso orgânico vitalício e licenciamento de mídia paga (Spark Ads / Meta Whitelisting)."
    },
    {
      title: "Aprovação & Revisões",
      detail: "Roteiro pré-aprovado antes da gravação + 1 rodada de ajustes de edição inclusa sem custo adicional."
    },
    {
      title: "Condições Comerciais",
      detail: "50% na aprovação do briefing + 50% na entrega final, ou faturamento 15/30 dias para agências cadastradas."
    },
    {
      title: "Transparência CONAR",
      detail: "Sinalização adequada de publicidade (#publi / parceria paga) preservando credibilidade da marca e conformidade."
    }
  ],

  faqs: [
    {
      q: "Qual a diferença entre contratar UGC e contratar uma Publi?",
      a: "No formato UGC, eu crio vídeos e fotos sob medida para a sua marca publicar nos canais dela e rodar em anúncios pagos (Meta/TikTok Ads). Já na Publi/Influência, além da criação, o conteúdo é publicado nos meus perfis (Reels, Stories e TikTok) alcançando a minha audiência de 407 mil+ seguidores."
    },
    {
      q: "Como funciona o envio de produtos e o prazo de entrega?",
      a: "Assim que o contrato e o roteiro são aprovados, informo o endereço do estúdio em São Paulo (SP). O prazo padrão de 5 a 7 dias úteis começa a contar a partir do recebimento do produto. Para campanhas urgentes, ofereço entrega expressa em 72h."
    },
    {
      q: "Vocês emitem Nota Fiscal e trabalham com faturamento para agências?",
      a: "Sim. Atuo com CNPJ ativo, contrato formal assinado digitalmente e emissão de NF-e. Para agências e grandes marcas com cadastro aprovado, aceitamos faturamento em 15 ou 30 dias após a entrega."
    },
    {
      q: "A marca pode impulsionar o vídeo como anúncio (Whitelisting / Dark Post)?",
      a: "Sim! Todos os pacotes já indicam o período incluso de mídia paga (30 a 90 dias). Caso a marca queira renovar o licenciamento ou rodar via Spark Ads / Whitelisting no meu perfil, temos tabela transparente de renovação."
    },
    {
      q: "Posso solicitar exclusividade de categoria durante a campanha?",
      a: "Com certeza. Podemos incluir cláusula de exclusividade de segmento (ex.: 30, 60 ou 90 dias sem divulgar concorrentes diretos) diretamente no contrato conforme a necessidade da campanha."
    }
  ],

  pressAndEvents: [
    {
      type: "Painel & Palestra",
      title: "Creator Economy & Conversão Real em Vídeos Curtos",
      venue: "Summit Beleza Digital SP · 2026"
    },
    {
      type: "Presença VIP & Cobertura",
      title: "Cobertura em tempo real de lançamentos, pop-ups e press days",
      venue: "São Paulo, Rio de Janeiro e capitais sob consulta"
    },
    {
      type: "Co-criação & Embaixadoria",
      title: "Desenvolvimento de kits curados, collabs e linhas assinadas",
      venue: "Projetos semestrais e anuais"
    }
  ],

  // Vitrine para seguidores (usada no Tier 4 Dual-Funnel!)
  followerCoupons: [
    {
      brand: "Lumière Derm",
      offer: "15% OFF em todo o site + brinde acima de R$ 199",
      code: "CLARA15",
      category: "Skincare",
      url: "#contato"
    },
    {
      brand: "Atelier Véra",
      offer: "10% OFF na coleção Linho Solar + frete grátis SP",
      code: "CLARAVERA10",
      category: "Moda",
      url: "#contato"
    },
    {
      brand: "Botânica Rio",
      offer: "20% OFF na primeira compra de kits Haircare",
      code: "CLARAHAIR20",
      category: "Haircare",
      url: "#contato"
    },
    {
      brand: "Kora Wellness",
      offer: "12% OFF no Ritual Matcha & Colágeno",
      code: "CLARAKORA",
      category: "Wellness",
      url: "#contato"
    }
  ]
};

window.CREATOR_THEMES = [
  { id: "editorial", label: "Editorial Nude", swatch: "#8E1B24", hint: "Beleza & Clássico" },
  { id: "obsidian", label: "Obsidian Luxury", swatch: "#D4AF6A", hint: "Moda & Tech Dark" },
  { id: "terracota", label: "Terracota Solar", swatch: "#C0502A", hint: "Lifestyle & Verão" },
  { id: "sage", label: "Sage Botanical", swatch: "#2D6246", hint: "Wellness & Saúde" }
];

window.buildWhatsAppUrl = function (message) {
  const num = window.CREATOR_DATA.contact.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
};

window.showCopyToast = function (text) {
  let toast = document.getElementById("global-copy-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-copy-toast";
    toast.className = "copy-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
};

window.copyTextSafe = function (text, feedback) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => window.showCopyToast(feedback || "Copiado!"),
      () => fallbackCopy(text, feedback)
    );
  } else {
    fallbackCopy(text, feedback);
  }
  function fallbackCopy(val, msg) {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    window.showCopyToast(msg || "Copiado!");
  }
};
