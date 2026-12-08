/* ==========================================================================
   PRIME UNIVERSAL DATA ENGINE — 1 CODEBASE · 4 NICHE PRESETS
   Persona 100% fictícia ("Lucas Rezende") + marcas/eventos fictícios para
   demonstração comercial. Alterne via URL (?nicho=esportes|tv|financas|turismo)
   ou pelo seletor ao vivo na barra de apresentação.
   ========================================================================== */

window.PRIME_THEMES = [
  { id: "carbon", label: "Carbono & Âmbar", swatch: "#F59E0B" },
  { id: "swiss", label: "Suíço Claro & Azul", swatch: "#1D4ED8" },
  { id: "arena", label: "Arena Esmeralda", swatch: "#22C55E" },
  { id: "navy", label: "Broadcast Navy & Ouro", swatch: "#E2B866" }
];

window.PRIME_SHARED = {
  personaName: "Lucas Rezende",
  firstName: "Lucas",
  handle: "@lucasrezende",
  city: "Belo Horizonte, MG",
  coverage: "Atendimento em todo o Brasil",
  portrait: "../../assets/prime-hero-portrait.jpg",
  updatedAt: "Atualizado em Dezembro/2026",
  contact: {
    whatsappNumber: "5531999990000",
    whatsappDisplay: "(31) 99999-0000",
    email: "comercial@lucasrezende.com.br",
    pressEmail: "agenda@lucasrezende.com.br",
    agency: "Rezende Mídia & Produções Ltda (CNPJ ativo)",
    responseSla: "Retorno comercial em até 3h úteis"
  },
  process: [
    { step: "01", tag: "Briefing & Escopo", title: "Alinhamento de meta e público.", desc: "Definimos objetivo (awareness, cliques, leads ou presença), entregáveis, prazos, exclusividade e contrato formal." },
    { step: "02", tag: "Pauta & Roteiro", title: "Aprovação antes da gravação.", desc: "Construção do ângulo editorial e falas-chave respeitando o tom nativo da audiência e o compliance da marca." },
    { step: "03", tag: "Produção Broadcast", title: "Imagem 4K, áudio limpo e edição.", desc: "Captação em estúdio próprio ou locação com qualidade de TV, cortes dinâmicos e versões 16:9 e 9:16." },
    { step: "04", tag: "Publicação & Relatório", title: "Entrega monitorada + KPIs.", desc: "Divulgação nos canais combinados, liberação de impulsionamento (se contratado) e relatório completo de performance." }
  ]
};

window.PRIME_NICHES = {
  esportes: {
    id: "esportes",
    shortLabel: "Esportes",
    defaultTheme: "arena",
    role: "Criador Esportivo · Comentarista & Host",
    badge: "Mídia Esportiva & Futebol · BH / Brasil",
    headlineStart: "Sua marca no centro da",
    headlineAccent: "resenha que movimenta milhões.",
    subheadline:
      "Cobertura diária de futebol, pós-jogo ao vivo, análises táticas e entretenimento esportivo com uma comunidade apaixonada, fiel e pronta para responder a ofertas reais.",
    bio:
      "Comunicador esportivo baseado em Belo Horizonte. Transformo paixão por futebol e bastidores de estádio em conteúdo diário de alta retenção no YouTube, Instagram e TikTok — conectando marcas esportivas, bebidas, tecnologia e serviços a uma audiência que assiste cada jogo com o celular na mão.",
    heroScene: "../../assets/prime-sports.jpg",
    heroSceneCaption: "Estúdio próprio · Pós-jogo ao vivo, cortes e quadros patrocinados",
    topKpis: [
      { value: "620 mil+", label: "Seguidores somados" },
      { value: "11,4M+", label: "Views orgânicos / mês" },
      { value: "6,8%", label: "Engajamento médio" },
      { value: "48+", label: "Marcas & ativações" }
    ],
    socials: [
      { network: "YouTube", handle: "Lucas Rezende Sports", followers: "245 mil", reach: "4,8M views/mês", er: "7,1%", note: "Lives pós-jogo com pico de 14 mil simultâneos e retenção de 62%" },
      { network: "Instagram", handle: "@lucasrezende", followers: "198 mil", reach: "3,4M alcance/mês", er: "6,4%", note: "Stories diários com 35 mil views médios em dias de rodada" },
      { network: "TikTok", handle: "@lucasrezende", followers: "177 mil", reach: "3,2M views/mês", er: "7,5%", note: "Cortes rápidos de opinião e bastidores com alto compartilhamento" }
    ],
    demographics: {
      gender: [{ label: "Homens", pct: 81 }, { label: "Mulheres", pct: 19 }],
      ages: [{ label: "18–24 anos", pct: 29 }, { label: "25–34 anos", pct: 42 }, { label: "35–44 anos", pct: 19 }, { label: "45+ anos", pct: 10 }],
      locations: [{ label: "Minas Gerais (BH e região)", pct: 46 }, { label: "São Paulo", pct: 19 }, { label: "Rio de Janeiro", pct: 11 }, { label: "Sul & Centro-Oeste", pct: 14 }, { label: "Nordeste & Outros", pct: 10 }],
      profileNote: "Público hiperengajado em dias de jogo, alto consumo de streaming, apostas regulamentadas, artigos esportivos, delivery, automóveis e bancos digitais."
    },
    brands: [
      { name: "ARENA PLAY", cat: "Entretenimento Esportivo" },
      { name: "VORTEX RUN", cat: "Calçados & Performance" },
      { name: "ENERGIA ZERO", cat: "Hidratação & Bebidas" },
      { name: "BANCO PULSO", cat: "Fintech & Cartões" },
      { name: "STADIUM GEAR", cat: "Vestuário Esportivo" },
      { name: "BRAVA GRILL", cat: "Alimentos & Delivery" },
      { name: "MOTOR PRIME", cat: "Automotivo" },
      { name: "SONIC AUDIO", cat: "Tech & Periféricos" }
    ],
    showreel: {
      title: "Showreel Esportivo 2026 · Pós-Jogo, Estádio & Ativações",
      duration: "01:45",
      format: "16:9 · Broadcast & YouTube",
      image: "../../assets/prime-sports.jpg",
      kpi: "11,4M views mensais · 68% retenção média"
    },
    works: [
      {
        id: "esp-1", aspect: "16:9", category: "youtube", catLabel: "YouTube & Lives",
        brand: "Arena Play", title: "Quadro Patrocinado Pós-Jogo ao Vivo (Temporada)",
        duration: "01:12", image: "../../assets/prime-sports.jpg", kpi: "420 mil views · 18.400 cliques no QR Code",
        objective: "Integração de 60s + QR Code na tela + menção em 8 rodadas consecutivas",
        breakdown: [
          { time: "00–15s", stage: "Entrada nativa na resenha", text: "Gancho conectado ao lance polêmico do jogo sem quebrar o ritmo da live." },
          { time: "16–50s", stage: "Demonstração + QR Code", text: "Leitura dinâmica com QR Code fixo e oferta exclusiva da rodada." },
          { time: "51–72s", stage: "Reforço nos comentários", text: "Link fixado no chat ao vivo gerando pico imediato de acessos." }
        ]
      },
      {
        id: "esp-2", aspect: "9:16", category: "reels", catLabel: "Reels & TikTok",
        brand: "Vortex Run", title: "Teste Real em Campo — Chuteira & Tênis de Treino",
        duration: "0:38", image: "../../assets/prime-hero-portrait.jpg", kpi: "310 mil views · 4,2% CTR nos Stories",
        objective: "Reels Collab + 4 Stories com link rastreável e cupom",
        breakdown: [
          { time: "00–03s", stage: "Gancho visual rápido", text: "Corte seco testando tração e conforto no primeiro contato." },
          { time: "04–28s", stage: "Análise direta", text: "3 pontos práticos que quem joga bola realmente avalia antes de comprar." },
          { time: "29–38s", stage: "CTA + Cupom", text: "Chamada direta com cupom LUCAS15 para rastreio de vendas." }
        ]
      },
      {
        id: "esp-3", aspect: "16:9", category: "eventos", catLabel: "Eventos & Ativação",
        brand: "Energia Zero", title: "Cobertura VIP Camarote & Ativação Pré-Clássico",
        duration: "01:28", image: "../../assets/prime-tv-stage.jpg", kpi: "580 mil impressões no fim de semana",
        objective: "Presença VIP + entrevistas com torcedores + cobertura em tempo real",
        breakdown: [
          { time: "00–20s", stage: "Clima de clássico", text: "Abertura dinâmica mostrando a marca integrada à experiência do torcedor." },
          { time: "21–65s", stage: "Resenha com público", text: "Entrevistas espontâneas no espaço da marca com alta taxa de compartilhamento." },
          { time: "66–88s", stage: "Fechamento editorial", text: "Entrega de vídeo resumo 4K para uso institucional da marca." }
        ]
      },
      {
        id: "esp-4", aspect: "9:16", category: "reels", catLabel: "Shorts & Ads",
        brand: "Banco Pulso", title: "Criativo UGC Esportivo — Cashback no Dia de Jogo",
        duration: "0:31", image: "../../assets/prime-finance.jpg", kpi: "3,6x ROAS · -39% custo por cadastro",
        objective: "Criativo performance para Meta Ads e TikTok Spark Ads",
        breakdown: [
          { time: "00–03s", stage: "Quebra de padrão", text: "Comparação direta de quanto o torcedor gasta no mês de jogos." },
          { time: "04–22s", stage: "Prova simples", text: "Tela limpa mostrando o cashback caindo na hora sem burocracia." },
          { time: "23–31s", stage: "Chamada de ação", text: "Convite objetivo para abrir conta pelo link patrocinado." }
        ]
      }
    ],
    cases: [
      {
        brand: "Arena Play", title: "Patrocínio Trimestral de Lives Pós-Jogo",
        format: "12 Lives YouTube + 24 Cortes + QR Code",
        summary: "Integração contínua durante a fase decisiva do campeonato com QR Code na tela e link fixado no chat.",
        metrics: [{ v: "2,1M", l: "Views acumulados" }, { v: "28,4k", l: "Cliques rastreados" }, { v: "4,1%", l: "CTR médio" }]
      },
      {
        brand: "Vortex Run", title: "Lançamento Linha Training — Reels + Stories",
        format: "2 Reels Collab + 3 Combos Stories + Cupom",
        summary: "Review técnico direto ao ponto com teste real de uso e provador de tamanhos, esgotando a grade masculina em 72h.",
        metrics: [{ v: "490k", l: "Alcance orgânico" }, { v: "6,9%", l: "Taxa engajamento" }, { v: "R$ 62k", l: "Vendas por cupom" }]
      },
      {
        brand: "Energia Zero", title: "Ativação Presencial Clássico Mineiro",
        format: "Presença VIP + Cobertura Real-Time + Aftermovie",
        summary: "Cobertura completa do pré-jogo no camarote com entrevistas e entrega de vídeo em 24h para os canais oficiais.",
        metrics: [{ v: "580k", l: "Impressões em 48h" }, { v: "41k", l: "Views nos Stories" }, { v: "100%", l: "SLA no prazo" }]
      }
    ],
    testimonials: [
      { quote: "Nosso melhor custo por aquisição no trimestre veio das lives do Lucas. A audiência confia nele e age na hora.", author: "Henrique Costa", role: "Head de Patrocínios · Arena Play" },
      { quote: "Entregou qualidade de TV aberta com velocidade de internet. Zero retrabalho no briefing e NF-e emitida no mesmo dia.", author: "Camila Duarte", role: "Gerente de Marca · Vortex Run" },
      { quote: "A presença dele no camarote transformou nossa ativação em conteúdo orgânico que rodou a cidade inteira.", author: "Thiago Mendes", role: "Diretor de Eventos · Energia Zero" }
    ],
    formats: [
      { id: "publi", badge: "Digital · Rápido", name: "Combo Reels + Stories", price: "R$ 2.400", unit: "Entrega em até 5 dias úteis", featured: false, items: ["1 Reels Collab (Instagram) + espelho TikTok", "1 sequência de 4 Stories com link e cupom", "Relatório de métricas em 7 dias", "Uso orgânico + 30d impulsionamento"] },
      { id: "quadro", badge: "Mais Procurado · Recorrente", name: "Patrocínio de Quadro / Live", price: "R$ 4.800", unit: "Pacote mensal (4 edições)", featured: true, items: ["Menção + inserção 60s em 4 vídeos/lives YouTube", "Logo e QR Code na tela durante a transmissão", "Link fixado na descrição e chat ao vivo", "4 cortes verticais patrocinados (Reels/Shorts)"] },
      { id: "evento", badge: "Presencial · BH / Brasil", name: "Presença VIP & Cobertura", price: "R$ 3.500", unit: "Diária de até 4h + cobertura", featured: false, items: ["Presença em camarote, loja ou evento esportivo", "Cobertura em tempo real nos Stories", "1 Reels resumo editado em 4K", "Entrevistas e interação com convidados"] }
    ],
    speakingTopics: [
      { tag: "Presença & Ativação", title: "Cobertura de Jogos, Camarotes & Fan Fests", desc: "Interação ao vivo com torcedores, entrevistas dinâmicas e entrega rápida de conteúdo." },
      { tag: "Mestre de Cerimônias", title: "Lançamentos Esportivos & Eventos Corporativos", desc: "Condução energética com timing de transmissão ao vivo e domínio de palco." },
      { tag: "Patrocínio Contínuo", title: "Cotas Mensais de Canal, Podcast & Pré-Jogo", desc: "Naming rights de quadros semanais com previsibilidade de alcance durante a temporada." }
    ],
    compliance: [
      { title: "CNPJ & Nota Fiscal (NF-e)", desc: "Empresa ativa com emissão rápida de NF-e e faturamento 15/30 dias para agências." },
      { title: "Publicidade Responsável & CONAR", desc: "Conformidade total com regras vigentes para marcas esportivas e casas regulamentadas." },
      { title: "Contrato & Exclusividade", desc: "Assinatura digital com cláusula clara de exclusividade de categoria durante a vigência." },
      { title: "Direitos de Imagem & Ads", desc: "Tabela transparente para Spark Ads, Whitelisting e uso em campanhas da marca." }
    ],
    simOptions: [
      { id: "publi", label: "Combo Reels + Stories", base: 2400, sla: "5 dias úteis" },
      { id: "quadro", label: "Patrocínio YouTube / Live", base: 4800, sla: "Calendário mensal" },
      { id: "ugc", label: "Criativo UGC p/ Ads", base: 1400, sla: "5 dias úteis" },
      { id: "evento", label: "Presença VIP / Evento", base: 3500, sla: "Conforme agenda" }
    ],
    faqs: [
      { q: "Vocês fecham cotas mensais para a temporada inteira?", a: "Sim! Temos cotas trimestrais e semestrais com exclusividade de segmento e condição comercial diferenciada por volume." },
      { q: "Atendem marcas fora de Minas Gerais?", a: "Com certeza. Apesar de forte concentração em BH/MG, mais de 54% da audiência está espalhada por SP, RJ, Sul e restante do Brasil — atendemos campanhas digitais nacionais e viagens sob demanda." },
      { q: "Emitem Nota Fiscal e assinam contrato de agência?", a: "Sim, operação 100% PJ com contrato digital, NF-e imediata e cadastro para faturamento em agências." }
    ]
  },

  tv: {
    id: "tv",
    shortLabel: "TV & Jornalismo",
    defaultTheme: "navy",
    role: "Apresentador, Jornalista & Mestre de Cerimônias",
    badge: "Jornalismo · TV · Palestras & Eventos Corporativos",
    headlineStart: "Credibilidade de TV para",
    headlineAccent: "elevar o palco da sua marca.",
    subheadline:
      "Mais de 10 anos de tela ao vivo conduzindo transmissões, entrevistas, convenções corporativas, mediação de painéis, media training e campanhas institucionais.",
    bio:
      "Jornalista, repórter e apresentador baseado em Belo Horizonte. Reconhecido pela dicção precisa, improviso seguro ao vivo e empatia com o público, conduzo eventos empresariais, convenções de vendas, podcasts corporativos e treinamentos de comunicação para executivos em todo o Brasil.",
    heroScene: "../../assets/prime-tv-stage.jpg",
    heroSceneCaption: "Apresentação ao vivo · Mestre de Cerimônias, Painéis & Convenções",
    topKpis: [
      { value: "10+ anos", label: "De jornalismo e TV ao vivo" },
      { value: "140+", label: "Eventos & convenções conduzidos" },
      { value: "380 mil+", label: "Audiência digital direta" },
      { value: "100%", label: "Compliance editorial & NF-e" }
    ],
    socials: [
      { network: "Instagram", handle: "@lucasrezende", followers: "210 mil", reach: "2,6M alcance/mês", er: "5,3%", note: "Bastidores de estúdio, entrevistas e cobertura de eventos" },
      { network: "LinkedIn", handle: "Lucas Rezende", followers: "68 mil", reach: "920 mil impr./mês", er: "4,9%", note: "Forte presença de diretores, RHs e organizadores de eventos" },
      { network: "YouTube & Cortes", handle: "Lucas Rezende", followers: "102 mil", reach: "1,4M views/mês", er: "5,8%", note: "Entrevistas, palestras na íntegra e quadros de comunicação" }
    ],
    demographics: {
      gender: [{ label: "Homens", pct: 54 }, { label: "Mulheres", pct: 46 }],
      ages: [{ label: "18–24 anos", pct: 14 }, { label: "25–34 anos", pct: 36 }, { label: "35–44 anos", pct: 31 }, { label: "45+ anos", pct: 19 }],
      locations: [{ label: "Minas Gerais (BH)", pct: 49 }, { label: "São Paulo", pct: 23 }, { label: "Rio de Janeiro", pct: 11 }, { label: "Brasília & Sul", pct: 10 }, { label: "Outras Capitais", pct: 7 }],
      profileNote: "Audiência qualificada, classes A/B, tomadores de decisão corporativos, executivos, empreendedores e público fiel de TV aberta e mídia regional/nacional."
    },
    brands: [
      { name: "FÓRUM MINAS", cat: "Summit Corporativo" },
      { name: "GRUPO HORIZONTE", cat: "Indústria & Energia" },
      { name: "BANCO MERCANTILIS", cat: "Instituição Financeira" },
      { name: "REDE VITAL", cat: "Saúde Corporativa" },
      { name: "EXPO INOVA BH", cat: "Congresso & Feira" },
      { name: "CONSTRUTORA ÁPICE", cat: "Mercado Imobiliário" },
      { name: "VÉRTICE TECH", cat: "Tecnologia B2B" },
      { name: "ACADEMIA LÍDER", cat: "Educação Executiva" }
    ],
    showreel: {
      title: "Showreel Oficial · Apresentação de TV, Mestre de Cerimônias & Palco",
      duration: "02:05",
      format: "16:9 · Broadcast HD/4K",
      image: "../../assets/prime-tv-stage.jpg",
      kpi: "140+ eventos corporativos · 0 atrasos ou imprevistos"
    },
    works: [
      {
        id: "tv-1", aspect: "16:9", category: "eventos", catLabel: "Mestre de Cerimônias",
        brand: "Fórum Minas", title: "Condução da Convenção Anual — 2.500 Participantes",
        duration: "01:52", image: "../../assets/prime-tv-stage.jpg", kpi: "NPS 96/100 · Reconvidado por 3 anos",
        objective: "Mestre de cerimônias + mediação de 3 painéis com CEOs",
        breakdown: [
          { time: "00–25s", stage: "Abertura de palco", text: "Ritmo ágil, leitura segura de roteiro e domínio de plateia." },
          { time: "26–80s", stage: "Mediação de executivos", text: "Perguntas inteligentes que mantêm o painel fluido e sem silêncios." },
          { time: "81–112s", stage: "Fechamento & energia", text: "Transição impecável para premiação e encerramento oficial." }
        ]
      },
      {
        id: "tv-2", aspect: "16:9", category: "youtube", catLabel: "Media Training & Palestra",
        brand: "Grupo Horizonte", title: "Palestra & Workshop: Comunicação Segura em Câmera",
        duration: "01:34", image: "../../assets/prime-finance.jpg", kpi: "180 líderes treinados · Avaliação 4,9/5",
        objective: "Treinamento prático de porta-vozes e palestra de abertura",
        breakdown: [
          { time: "00–20s", stage: "Bastidores da TV", text: "Técnicas reais de quem entra ao vivo todos os dias sob pressão." },
          { time: "21–70s", stage: "Dinâmica prática", text: "Como estruturar mensagens-chave em 30 segundos para imprensa e vídeos." },
          { time: "71–94s", stage: "Resultados práticos", text: "Depoimento da diretoria de comunicação sobre evolução do time." }
        ]
      },
      {
        id: "tv-3", aspect: "9:16", category: "reels", catLabel: "Campanha Institucional",
        brand: "Construtora Ápice", title: "Vídeo Institucional + Apresentação de Empreendimento",
        duration: "0:48", image: "../../assets/prime-hero-portrait.jpg", kpi: "610 mil views · 2,9x mais leads qualificados",
        objective: "Apresentação em estúdio + externas para campanha digital e TV",
        breakdown: [
          { time: "00–05s", stage: "Autoridade imediata", text: "Enquadramento jornalístico gerando confiança logo no primeiro frame." },
          { time: "06–36s", stage: "Tour guiado claro", text: "Tradução dos diferenciais técnicos em linguagem acessível ao comprador." },
          { time: "37–48s", stage: "Convite comercial", text: "Fechamento direto direcionando para agendamento de visita." }
        ]
      },
      {
        id: "tv-4", aspect: "16:9", category: "youtube", catLabel: "Podcast & Broadcast",
        brand: "Vértice Tech", title: "Host Convidado — Videocast Corporativo (6 Episódios)",
        duration: "01:20", image: "../../assets/prime-sports.jpg", kpi: "340 mil views na temporada",
        objective: "Condução completa de temporada de videocast B2B da marca",
        breakdown: [
          { time: "00–20s", stage: "Abertura de episódio", text: "Apresentação dinâmica criando atmosfera de programa de TV." },
          { time: "21–60s", stage: "Entrevista aprofundada", text: "Condução natural extraindo grandes histórias dos clientes e executivos." },
          { time: "61–80s", stage: "Cortes virais", text: "Frases pensadas para gerar dezenas de cortes no LinkedIn e Instagram." }
        ]
      }
    ],
    cases: [
      {
        brand: "Fórum Minas", title: "Mestre de Cerimônias & Mediação de Painéis",
        format: "2 Dias de Congresso · 2.500 pessoas ao vivo",
        summary: "Condução completa do palco principal, entrevistas de bastidor e gestão de cronograma ao vivo sem atrasos.",
        metrics: [{ v: "96/100", l: "NPS da plateia" }, { v: "3 anos", l: "Contrato renovado" }, { v: "0 min", l: "Atraso na grade" }]
      },
      {
        brand: "Construtora Ápice", title: "Campanha de Lançamento Imobiliário",
        format: "Filme 16:9 + 3 Cortes 9:16 + Presença Stand",
        summary: "Uso da credibilidade jornalística para apresentar um empreendimento de alto padrão com clareza e sofisticação.",
        metrics: [{ v: "610k", l: "Visualizações totais" }, { v: "2,9x", l: "Lift em leads" }, { v: "100%", l: "Aprovação jurídica" }]
      },
      {
        brand: "Grupo Horizonte", title: "Media Training para Diretoria Executiva",
        format: "Workshop Presencial (8h) + Simulação Câmera",
        summary: "Preparação de 18 porta-vozes para entrevistas de imprensa, crises e vídeos internos.",
        metrics: [{ v: "4,9/5", l: "Nota média RH" }, { v: "18", l: "Executivos treinados" }, { v: "4", l: "Turmas fechadas" }]
      }
    ],
    testimonials: [
      { quote: "Ter um profissional com tarimba de TV ao vivo dá paz absoluta para quem organiza um evento de 2 mil pessoas.", author: "Patrícia Alencar", role: "Diretora de Eventos · Fórum Minas" },
      { quote: "Ele absorveu nosso briefing complexo em 20 minutos e conduziu o painel com os CEOs como se trabalhasse no setor há anos.", author: "Eduardo Vasconcelos", role: "VP Corporativo · Grupo Horizonte" },
      { quote: "A credibilidade da apresentação dobrou o tempo médio de retenção da nossa campanha digital.", author: "Fernanda Rocha", role: "Head de Marketing · Construtora Ápice" }
    ],
    formats: [
      { id: "mc", badge: "Mais Contratado · Eventos", name: "Mestre de Cerimônias / Mediador", price: "R$ 5.500", unit: "Diária presencial (até 6h)", featured: true, items: ["Reunião prévia de alinhamento e revisão de roteiro", "Condução de palco + mediação de 1 a 2 painéis", "Passagem de som e ensaio técnico no local", "Flexibilidade de improviso ao vivo (padrão TV)"] },
      { id: "palestra", badge: "Corporativo · RH & Liderança", name: "Palestra ou Media Training", price: "R$ 6.800", unit: "Palestra 60 min ou Workshop", featured: false, items: ["Conteúdo customizado para o momento da empresa", "Técnicas práticas de comunicação sob pressão", "Sessão de Q&A com a plateia", "Material de apoio em PDF para participantes"] },
      { id: "institucional", badge: "Vídeo & Digital", name: "Apresentação Institucional / Publi", price: "R$ 3.900", unit: "Gravação em estúdio ou externa", featured: false, items: ["Apresentação de filme institucional ou campanha", "Versão 16:9 + corte vertical 9:16", "Licenciamento de uso comercial transparente", "Emissão de NF-e e contrato formal"] }
    ],
    speakingTopics: [
      { tag: "Mestre de Cerimônias", title: "Convenções, Premiações & Lançamentos Corporativos", desc: "Segurança de telejornal ao vivo somada à leveza necessária para engajar grandes plateias." },
      { tag: "Palestra Principal", title: "Comunicação Sob Pressão: O Que o Ao Vivo Ensina aos Líderes", desc: "Como falar com clareza, gerir imprevistos e conquistar confiança em reuniões, palcos e câmeras." },
      { tag: "Workshop Executivo", title: "Media Training & Oratória para Câmera", desc: "Treinamento prático para C-levels, porta-vozes e times comerciais gravarem e darem entrevistas com naturalidade." }
    ],
    compliance: [
      { title: "Compliance Editorial & Emissora", desc: "Análise prévia de escopo garantindo total conformidade com normas de imprensa e contratos vigentes." },
      { title: "CNPJ & Nota Fiscal (NF-e)", desc: "Faturamento corporativo ágil, certidões em dia e cadastro rápido em grandes empresas/agências." },
      { title: "Rider Técnico & Logística", desc: "Checklist pronto de áudio, teleprompter, camarim e deslocamento aéreo/terrestre para todo o Brasil." },
      { title: "Press Kit em PDF 1-Clique", desc: "Fotos em alta, mini-bio oficial e ficha técnica prontas para envio imediato à diretoria e organização." }
    ],
    simOptions: [
      { id: "mc", label: "Mestre de Cerimônias", base: 5500, sla: "Conforme agenda" },
      { id: "palestra", label: "Palestra / Media Training", base: 6800, sla: "Sob agendamento" },
      { id: "video", label: "Apresentação Vídeo / Podcast", base: 3900, sla: "7 dias úteis" },
      { id: "publi", label: "Campanha Digital / Publi", base: 3200, sla: "7 dias úteis" }
    ],
    faqs: [
      { q: "Você atende eventos fora de Belo Horizonte?", a: "Sim, realizo convenções, mediações e palestras em todo o Brasil (logística aérea/hospedagem combinada separadamente ou em pacote fechado)." },
      { q: "Como funciona a revisão do roteiro de Mestre de Cerimônias?", a: "Fazemos uma call de alinhamento antes do evento para ajustar pronúncias de executivos, timing de premiações e tom exato da marca." },
      { q: "Vocês respeitam regras de compliance jornalístico em publicidade?", a: "Absolutamente. Todo projeto comercial passa por alinhamento prévio de formato e conformidade para proteger tanto a marca quanto a credibilidade editorial." }
    ]
  },

  financas: {
    id: "financas",
    shortLabel: "Finanças",
    defaultTheme: "swiss",
    role: "Educador Financeiro · Analista & Creator",
    badge: "Finanças · Investimentos & Negócios · Brasil",
    headlineStart: "Autoridade financeira que",
    headlineAccent: "converte em clientes reais.",
    subheadline:
      "Conteúdo claro e baseado em dados sobre investimentos, renda fixa, planejamento patrimonial e empreendedorismo para uma audiência de alto poder decisório.",
    bio:
      "Educador financeiro e comunicador focado em traduzir macroeconomia, investimentos e gestão patrimonial em decisões práticas. Com forte distribuição no YouTube, Instagram e Newsletter semanal, ajudo bancos, corretoras, fintechs e softwares B2B a educarem o mercado e gerarem aberturas de conta qualificadas.",
    heroScene: "../../assets/prime-finance.jpg",
    heroSceneCaption: "Análises de mercado, YouTube profundo e newsletter de alta abertura",
    topKpis: [
      { value: "510 mil+", label: "Seguidores + Leitores" },
      { value: "44%", label: "Abertura na Newsletter" },
      { value: "4,3%", label: "CTR médio em links" },
      { value: "R$ 8,5k+", label: "Renda média audiência" }
    ],
    socials: [
      { network: "YouTube", handle: "Lucas Rezende Finanças", followers: "230 mil", reach: "3,1M views/mês", er: "6,1%", note: "Vídeos longos (12–18 min) com alta intenção de busca e compra" },
      { network: "Instagram", handle: "@lucasrezende", followers: "195 mil", reach: "2,2M alcance/mês", er: "4,9%", note: "Carrosséis salváveis e Reels explicativos de alta conversão" },
      { network: "Newsletter Semanal", handle: "Radar Patrimonial", followers: "85 mil", reach: "44% open rate", er: "5,2% CTR", note: "Leitores recorrentes (empresários, investidores e profissionais A/B)" }
    ],
    demographics: {
      gender: [{ label: "Homens", pct: 64 }, { label: "Mulheres", pct: 36 }],
      ages: [{ label: "18–24 anos", pct: 15 }, { label: "25–34 anos", pct: 44 }, { label: "35–44 anos", pct: 27 }, { label: "45+ anos", pct: 14 }],
      locations: [{ label: "São Paulo", pct: 36 }, { label: "Minas Gerais", pct: 21 }, { label: "Rio de Janeiro", pct: 13 }, { label: "Sul (PR/SC/RS)", pct: 18 }, { label: "Demais Regiões", pct: 12 }],
      profileNote: "78% já investem regularmente ou possuem CNPJ ativo. Alta conversão em corretoras, bancos digitais, seguros, ERPs, cartões black e educação executiva."
    },
    brands: [
      { name: "ÁPICE INVEST", cat: "Corretora & Wealth" },
      { name: "BANCO PULSO", cat: "Conta PJ & Cartões" },
      { name: "NEXUS ERP", cat: "Software Financeiro" },
      { name: "SEGURO VITAL", cat: "Proteção Patrimonial" },
      { name: "CONTA GLOBAL", cat: "Câmbio & Exterior" },
      { name: "CAPITAL DAY", cat: "Congresso Finanças" },
      { name: "FISCAL PRO", cat: "Contabilidade Digital" },
      { name: "ATLAS CARD", cat: "Benefícios & Milhas" }
    ],
    showreel: {
      title: "Showreel Finanças · Integrações YouTube, Palestras & Análises",
      duration: "01:50",
      format: "16:9 · Estúdio 4K",
      image: "../../assets/prime-finance.jpg",
      kpi: "4,3% CTR médio · +32 mil contas abertas em campanhas"
    },
    works: [
      {
        id: "fin-1", aspect: "16:9", category: "youtube", catLabel: "YouTube Integração",
        brand: "Conta Global", title: "Integração 90s — Como Investir e Viajar em Dólar",
        duration: "01:32", image: "../../assets/prime-finance.jpg", kpi: "290 mil views · 9.800 cadastros rastreados",
        objective: "Inserção dedicada de 90s + link UTM na descrição + comentário fixado",
        breakdown: [
          { time: "00–18s", stage: "Conexão educativa", text: "Mostra o custo real de taxas ocultas antes de apresentar a solução." },
          { time: "19–70s", stage: "Demo na prática", text: "Passo a passo transparente de spread, IOF e usabilidade do app." },
          { time: "71–92s", stage: "Oferta rastreável", text: "Link exclusivo com isenção na primeira remessa." }
        ]
      },
      {
        id: "fin-2", aspect: "9:16", category: "reels", catLabel: "Reels & Carrossel",
        brand: "Banco Pulso", title: "Conta PJ Sem Tarifa — Comparativo Objetivo",
        duration: "0:44", image: "../../assets/prime-hero-portrait.jpg", kpi: "410 mil views · 11.200 salvamentos",
        objective: "Reels + 5 Stories com link direto de abertura de conta PJ",
        breakdown: [
          { time: "00–03s", stage: "Gancho numérico", text: "Quanto um pequeno empresário desperdiça por ano em tarifas bancárias." },
          { time: "04–33s", stage: "Comparativo limpo", text: "3 recursos práticos que facilitam o fluxo de caixa diário." },
          { time: "34–44s", stage: "Conversão direta", text: "Chamada clara para testar sem custo pelo link da bio." }
        ]
      },
      {
        id: "fin-3", aspect: "16:9", category: "eventos", catLabel: "Palestra Corporativa",
        brand: "Capital Day", title: "Keynote: Decisões Inteligentes em Cenários de Juros Altos",
        duration: "01:40", image: "../../assets/prime-tv-stage.jpg", kpi: "1.400 investidores · Nota 4,95/5",
        objective: "Palestra principal + painel de perguntas com gestores de fundos",
        breakdown: [
          { time: "00–25s", stage: "Contextualização macro", text: "Leitura clara de dados sem jargão difícil." },
          { time: "26–75s", stage: "Framework prático", text: "Estratégia simples de alocação e controle emocional." },
          { time: "76–100s", stage: "Engajamento final", text: "Encerramento aplaudido com alto volume de marcações nas redes." }
        ]
      },
      {
        id: "fin-4", aspect: "16:9", category: "youtube", catLabel: "Newsletter & Conteúdo",
        brand: "Nexus ERP", title: "Edição Patrocinada Especial — Radar Patrimonial",
        duration: "01:05", image: "../../assets/prime-sports.jpg", kpi: "46% taxa de abertura · 5,8% CTR",
        objective: "Patrocínio exclusivo de 2 edições da newsletter (85 mil assinantes)",
        breakdown: [
          { time: "00–20s", stage: "Curadoria de alto valor", text: "Leitura executiva nas primeiras horas da manhã." },
          { time: "21–48s", stage: "Bloco patrocinado nativo", text: "Estudo de caso real sobre ganho de margem com automação." },
          { time: "49–65s", stage: "Lead B2B qualificado", text: "Link direto para agendamento de demonstração com time comercial." }
        ]
      }
    ],
    cases: [
      {
        brand: "Conta Global", title: "Aquisição de Contas Internacionais (YouTube + News)",
        format: "2 Integrações YouTube + 2 Newsletters + Stories",
        summary: "Explicação transparente sobre câmbio e proteção patrimonial gerando tráfego perene de busca por mais de 6 meses.",
        metrics: [{ v: "9.800", l: "Contas abertas" }, { v: "4,9%", l: "CTR médio UTM" }, { v: "-44%", l: "CAC vs. mídia paga" }]
      },
      {
        brand: "Banco Pulso", title: "Campanha Conta PJ & Cartão Corporativo",
        format: "3 Reels + 2 Combos Stories + Whitelisting 60d",
        summary: "Conteúdo focado na dor real de donos de negócio e profissionais liberais.",
        metrics: [{ v: "820k", l: "Alcance qualificado" }, { v: "18,5k", l: "Salvamentos" }, { v: "3,5x", l: "ROAS em ads" }]
      },
      {
        brand: "Nexus ERP", title: "Geração de Leads B2B via Newsletter + LinkedIn",
        format: "4 Edições Newsletter + 2 Artigos Patrocinados",
        summary: "Acesso direto à caixa de entrada de 85 mil leitores de perfil empreendedor e investidor.",
        metrics: [{ v: "46%", l: "Taxa de abertura" }, { v: "5,8%", l: "Cliques qualificados" }, { v: "310+", l: "Demos agendadas" }]
      }
    ],
    testimonials: [
      { quote: "Nosso menor CAC entre todos os canais de influência veio da combinação YouTube + Newsletter do Lucas.", author: "Rodrigo Peixoto", role: "Head de Growth · Conta Global" },
      { quote: "Rigor técnico, zero promessa sensacionalista e total alinhamento com nosso time jurídico e de compliance.", author: "Juliana Ferraz", role: "Diretora de Marketing · Ápice Invest" },
      { quote: "A palestra dele na convenção dos nossos clientes gerou um engajamento que virou pipeline comercial na semana seguinte.", author: "Marcelo Vieira", role: "CMO · Nexus ERP" }
    ],
    formats: [
      { id: "yt", badge: "Alta Intenção · Busca Perene", name: "Integração YouTube (60–90s)", price: "R$ 5.200", unit: "Vídeo perene + UTM + link fixado", featured: true, items: ["Inserção nativa de 60s a 90s em vídeo de alta busca", "Link rastreável UTM na 1ª linha da descrição + comentário fixado", "1 combo de 4 Stories de reforço no lançamento", "Relatório de cliques e retenção em 15 dias"] },
      { id: "news", badge: "B2B & Decisores", name: "Newsletter + Combo Instagram", price: "R$ 3.600", unit: "85 mil assinantes + 195 mil IG", featured: false, items: ["Destaque exclusivo em 1 edição da Newsletter (44% open rate)", "1 Reels ou Carrossel educativo no Instagram", "Sequência de Stories com link direto", "Entrega de métricas completas (open, CTR, salvamentos)"] },
      { id: "palestra", badge: "Empresas & Bancos", name: "Palestra Corporativa / Webinar", price: "R$ 7.500", unit: "Presencial ou Online", featured: false, items: ["Palestra de 60 min sobre Finanças, Economia ou Patrimônio", "Sessão de perguntas e respostas com clientes/equipe", "Alinhamento prévio com diretoria e compliance", "NF-e e contrato formal inclusos"] }
    ],
    speakingTopics: [
      { tag: "Palestra Clientes", title: "Planejamento Patrimonial & Investimentos Sem Complicação", desc: "Ideal para eventos de bancos, assessorias, cooperativas de crédito e lançamentos imobiliários." },
      { tag: "Educação Corporativa", title: "Saúde Financeira & Produtividade para Times", desc: "Programa prático para RHs e convenções internas com linguagem acessível e sem conflito de interesses." },
      { tag: "Mídia & Conteúdo", title: "Séries Educativas & Webinars Patrocinados", desc: "Co-produção de conteúdos aprofundados que constroem confiança e reduzem o custo de aquisição." }
    ],
    compliance: [
      { title: "Rigor Regulatório (CVM / CONAR)", desc: "Comunicação educativa transparente, com disclaimers claros e sinalização correta de publicidade." },
      { title: "Auditoria de Métricas & UTM", desc: "Acompanhamento com links rastreáveis e transparência total em abertura, retenção e cliques." },
      { title: "CNPJ & Nota Fiscal (NF-e)", desc: "Operação jurídica estruturada pronta para homologação de bancos, corretoras e grandes empresas." },
      { title: "Exclusividade de Categoria", desc: "Cláusula opcional de exclusividade de segmento financeiro negociada por campanha ou trimestre." }
    ],
    simOptions: [
      { id: "yt", label: "Integração YouTube (90s)", base: 5200, sla: "7 dias úteis" },
      { id: "news", label: "Newsletter + Instagram", base: 3600, sla: "5 dias úteis" },
      { id: "combo", label: "Campanha 360° (YT+IG+News)", base: 7900, sla: "10 dias úteis" },
      { id: "palestra", label: "Palestra / Webinar", base: 7500, sla: "Sob agenda" }
    ],
    faqs: [
      { q: "Como funciona a aprovação jurídica/compliance de bancos e corretoras?", a: "Enviamos roteiro completo e cortes finais antes da publicação, respeitando integralmente os disclaimers obrigatórios e revisões do time de compliance da instituição." },
      { q: "Os links no YouTube e Newsletter são rastreáveis?", a: "Sim, trabalhamos sempre com links UTM exclusivos da marca e cupom/código dedicado para atribuição limpa de CAC e conversões." },
      { q: "Fazem contratos recorrentes trimestrais?", a: "Sim! Campanhas contínuas de 3 a 6 meses geram familiaridade na audiência e costumam reduzir o custo por conversão em até 35%." }
    ]
  },

  turismo: {
    id: "turismo",
    shortLabel: "Turismo",
    defaultTheme: "carbon",
    role: "Creator de Viagens · Filmmaker & Destinos",
    badge: "Turismo · Hotelaria · Experiências & Destinos",
    headlineStart: "Transformo destinos e hotéis",
    headlineAccent: "no próximo desejo de viagem.",
    subheadline:
      "Produção cinematográfica de viagens, reviews honestos de hotéis, resorts e companhias aéreas para marcas de turismo que querem elevar reservas diretas e desejo de marca.",
    bio:
      "Creator de viagens e filmmaker com olhar cinematográfico. Produzo roteiros, filmes em 4K, Reels imersivos e guias detalhados de destinos no Brasil e exterior — unindo estética de documentário com informações práticas (custos, melhor época, experiências) que realmente fazem o viajante reservar.",
    heroScene: "../../assets/prime-travel.jpg",
    heroSceneCaption: "Filmmaking 4K · Hotéis, Resorts, Destinos & Press Trips",
    topKpis: [
      { value: "490 mil+", label: "Seguidores viajantes" },
      { value: "8,6M+", label: "Views mensais" },
      { value: "6,1%", label: "Taxa de salvamento" },
      { value: "28", label: "Países & destinos" }
    ],
    socials: [
      { network: "Instagram", handle: "@lucasrezende", followers: "235 mil", reach: "4,1M alcance/mês", er: "6,2%", note: "Reels cinematográficos com altíssima taxa de salvamento e envio" },
      { network: "YouTube", handle: "Lucas Rezende Pelo Mundo", followers: "152 mil", reach: "2,4M views/mês", er: "5,9%", note: "Guias completos de viagem pesquisados o ano inteiro no Google/YT" },
      { network: "TikTok", handle: "@lucasrezende", followers: "103 mil", reach: "2,1M views/mês", er: "6,8%", note: "Dicas rápidas de hospedagem, milhas e experiências imperdíveis" }
    ],
    demographics: {
      gender: [{ label: "Mulheres", pct: 53 }, { label: "Homens", pct: 47 }],
      ages: [{ label: "18–24 anos", pct: 18 }, { label: "25–34 anos", pct: 45 }, { label: "35–44 anos", pct: 25 }, { label: "45+ anos", pct: 12 }],
      locations: [{ label: "São Paulo", pct: 34 }, { label: "Minas Gerais", pct: 20 }, { label: "Rio de Janeiro", pct: 15 }, { label: "Sul (PR/SC/RS)", pct: 18 }, { label: "Nordeste & CO", pct: 13 }],
      profileNote: "Público viajante frequente (2 a 4 viagens/ano), classes A/B, decisor de hospedagens boutique, resorts, seguro viagem, malas, tecnologia e câmbio."
    },
    brands: [
      { name: "SOLARIS RESORTS", cat: "Hotelaria & Luxo" },
      { name: "VOE AZIMUTE", cat: "Companhia Aérea" },
      { name: "DESTINO SERRA", cat: "Secretaria Turismo" },
      { name: "NOMAD BAG", cat: "Malas & Acessórios" },
      { name: "SEGURO VIAJANTE", cat: "Assistência Viagem" },
      { name: "VILA MIRANTE", cat: "Hotel Boutique" },
      { name: "CONTA GLOBAL", cat: "Câmbio Internacional" },
      { name: "CINE OPTICS", cat: "Câmeras & Drones" }
    ],
    showreel: {
      title: "Showreel Destinos 4K · Hotelaria, Drone & Narrativa de Viagem",
      duration: "01:58",
      format: "16:9 · Cinema 4K + Drone",
      image: "../../assets/prime-travel.jpg",
      kpi: "8,6M views mensais · 28 destinos filmados em 4K"
    },
    works: [
      {
        id: "tur-1", aspect: "16:9", category: "youtube", catLabel: "Filme de Destino",
        brand: "Solaris Resorts", title: "Experiência Completa 4K — Resort All-Inclusive Litoral",
        duration: "01:46", image: "../../assets/prime-travel.jpg", kpi: "640 mil views · +31% buscas diretas no mês",
        objective: "Mini-documentário YouTube + 3 Reels + banco de 30 fotos/takes 4K para o hotel",
        breakdown: [
          { time: "00–15s", stage: "Abertura aérea 4K", text: "Takes de drone ao nascer do sol criando impacto cinematográfico imediato." },
          { time: "16–75s", stage: "Jornada do hóspede", text: "Gastronomia, suíte, spa e experiências mostradas com olhar natural e envolvente." },
          { time: "76–106s", stage: "Guia prático + Reserva", text: "Informações claras e link exclusivo de reserva direta com benefício." }
        ]
      },
      {
        id: "tur-2", aspect: "9:16", category: "reels", catLabel: "Reels Viral",
        brand: "Vila Mirante", title: "O Hotel Boutique Mais Surpreendente da Serra",
        duration: "0:36", image: "../../assets/prime-hero-portrait.jpg", kpi: "1,1M views · 48 mil salvamentos",
        objective: "Reels Collab + 2 sequências de Stories com link de reservas",
        breakdown: [
          { time: "00–03s", stage: "Frame de desejo", text: "Abertura na varanda com neblina da manhã e café fumegante." },
          { time: "04–26s", stage: "Roteiro sensorial", text: "Cortes no ritmo da música destacando arquitetura, lareira e vista." },
          { time: "27–36s", stage: "Serviço + Cupom", text: "Distância da capital + cupom LUCAS10 para reservas no site oficial." }
        ]
      },
      {
        id: "tur-3", aspect: "16:9", category: "eventos", catLabel: "Press Trip / Destino",
        brand: "Destino Serra", title: "Campanha de Temporada — Rota Gastronômica & Natureza",
        duration: "01:30", image: "../../assets/prime-tv-stage.jpg", kpi: "1,9M impressões · 92 mil compartilhamentos",
        objective: "Cobertura de 4 dias de destino com entrega de vídeos e banco de imagens",
        breakdown: [
          { time: "00–20s", stage: "Storytelling regional", text: "Conexão autêntica com produtores locais e paisagens únicas." },
          { time: "21–68s", stage: "Roteiro de 3 dias", text: "Estrutura pronta que o seguidor salva para replicar no feriado." },
          { time: "69–90s", stage: "Acervo para secretaria", text: "Entrega de takes brutos e fotos editadas para campanhas oficiais." }
        ]
      },
      {
        id: "tur-4", aspect: "9:16", category: "reels", catLabel: "UGC Viagem & Marcas",
        brand: "Nomad Bag", title: "Teste Real em Aeroporto — Mala de Bordo Indestrutível",
        duration: "0:34", image: "../../assets/prime-finance.jpg", kpi: "3,9x ROAS · 4,1% CTR em Meta Ads",
        objective: "Pack de 3 criativos UGC gravados em viagem real para tráfego pago",
        breakdown: [
          { time: "00–03s", stage: "Dor de viajante", text: "Mostra o problema clássico de rodinhas e organização no embarque." },
          { time: "04–24s", stage: "Prova em trânsito", text: "Compartimento de notebook, zíper reforçado e espaço real para 7 dias." },
          { time: "25–34s", stage: "CTA de compra", text: "Chamada direta com garantia vitalícia e desconto." }
        ]
      }
    ],
    cases: [
      {
        brand: "Vila Mirante", title: "Lançamento de Temporada de Inverno",
        format: "2 Reels Collab + Stories + Banco de 25 Fotos",
        summary: "Narrativa visual de desejo aliada a roteiro prático de fim de semana gerando recorde de ocupação em julho.",
        metrics: [{ v: "1,1M", l: "Views orgânicos" }, { v: "48k", l: "Salvamentos" }, { v: "+38%", l: "Reservas diretas" }]
      },
      {
        brand: "Solaris Resorts", title: "Press Trip + Produção de Banco Audiovisual",
        format: "Filme YouTube 4K + 3 Reels + Acervo 4K + Drone",
        summary: "Além da divulgação para 490 mil seguidores, o resort recebeu acervo profissional pronto para o site e anúncios.",
        metrics: [{ v: "640k", l: "Alcance inicial" }, { v: "40+", l: "Takes & fotos 4K" }, { v: "12 meses", l: "Licença uso site" }]
      },
      {
        brand: "Seguro Viajante", title: "Campanha Férias & Feriados (YouTube + IG)",
        format: "2 Integrações YouTube + Stories + Cupom",
        summary: "Conteúdo utilitário sobre checklist de viagem internacional gerando vendas recorrentes todo mês.",
        metrics: [{ v: "5,1%", l: "CTR médio" }, { v: "4.200", l: "Cotações geradas" }, { v: "3,8x", l: "ROAS estimado" }]
      }
    ],
    testimonials: [
      { quote: "Em 48 horas após o Reels ir ao ar, nossa central de reservas recebeu o triplo de pedidos de cotação.", author: "Claudia Ribeiro", role: "Diretora Comercial · Vila Mirante" },
      { quote: "Contratamos influência e ainda saímos com um banco de imagens 4K e drone melhor do que muitas produtoras entregam.", author: "Gustavo Lemos", role: "Gerente de Marketing · Solaris Resorts" },
      { quote: "O vídeo no YouTube continua trazendo vendas pelo cupom meses depois da publicação.", author: "Renata Soares", role: "Head Digital · Seguro Viajante" }
    ],
    formats: [
      { id: "hotel", badge: "Mais Procurado · Hotelaria", name: "Experiência & Cobertura de Hotel", price: "R$ 4.900", unit: "Imersão 2–3 dias + produção 4K", featured: true, items: ["2 Reels cinematográficos Collab + Stories diários", "Banco de 20 fotos editadas + 10 takes 4K/Drone para o hotel", "Link direto de reservas + cupom exclusivo rastreável", "Direito de uso nos canais oficiais e site do hotel"] },
      { id: "destino", badge: "Destinos & Resorts", name: "Campanha Completa + YouTube 4K", price: "R$ 8.500", unit: "Projeto cinematográfico completo", featured: false, items: ["1 Vídeo Guia completo 4K no YouTube (busca perene)", "3 Reels / TikToks de alto impacto visual", "Acervo audiovisual completo (foto + drone + vídeo)", "Relatório completo de alcance, salvamentos e cliques"] },
      { id: "marca", badge: "Marcas de Viagem & Tech", name: "Publi / UGC em Viagem Real", price: "R$ 2.900", unit: "Malas, seguros, câmbio, apps", featured: false, items: ["1 Reels + 4 Stories gravados em locação real de viagem", "Opção de 2 criativos UGC para tráfego pago", "Cupom e link rastreável UTM", "Entrega em até 7 dias úteis"] }
    ],
    speakingTopics: [
      { tag: "Hotelaria & Resorts", title: "Produção de Acervo + Divulgação Integrada", desc: "Unimos entrega de produtora cinematográfica (câmera 4K + drone homologado) com distribuição orgânica de alcance nacional." },
      { tag: "Secretarias & Destinos", title: "Press Trips & Roteiros de Temporada", desc: "Cobertura completa valorizando gastronomia, hospedagem, cultura e passeios locais." },
      { tag: "Marcas Globais", title: "Ativações para Câmbio, Seguros, Malas & Companhias", desc: "Demonstração autêntica do produto em uso real durante embarques e expedições." }
    ],
    compliance: [
      { title: "Equipamento Cinema 4K + Drone", desc: "Produção própria completa (câmera 4K, estabilizador, microfonia sem fio e drone homologado ANAC)." },
      { title: "Licenciamento de Acervo Claro", desc: "Cessão documentada para uso das fotos e vídeos no site, OTA e anúncios da propriedade." },
      { title: "CNPJ & Nota Fiscal (NF-e)", desc: "Contrato formal e NF-e para hotéis, redes hoteleiras, operadoras e agências de turismo." },
      { title: "Transparência & Prazo", desc: "Cronograma claro de entrega de prévia, ajustes finos e publicação sincronizada com a alta temporada." }
    ],
    simOptions: [
      { id: "hotel", label: "Cobertura Hotel / Resort", base: 4900, sla: "Imersão 2–3 dias" },
      { id: "destino", label: "Campanha Destino + YouTube", base: 8500, sla: "Projeto completo" },
      { id: "marca", label: "Publi / UGC Marca Viagem", base: 2900, sla: "7 dias úteis" },
      { id: "acervo", label: "Só Produção de Acervo 4K", base: 3800, sla: "Entrega 7 dias" }
    ],
    faqs: [
      { q: "O hotel pode usar as fotos e vídeos produzidos no próprio site e anúncios?", a: "Sim! Nossos pacotes de hotelaria já incluem licenciamento claro para uso nos canais oficiais e site do hotel, com opção de extensão para tráfego pago." },
      { q: "Vocês trabalham apenas por permuta de hospedagem?", a: "Trabalhamos com cachê profissional + hospedagem/logística da equipe, garantindo entrega de qualidade cinematográfica, cronograma contratual e licenciamento formal de acervo." },
      { q: "Você possui equipamento próprio de drone e captação 4K?", a: "Sim, toda a captação aérea e de solo é feita em 4K com equipamento próprio e tratamento de cor profissional." }
    ]
  }
};

window.getPrimeContext = function () {
  const params = new URLSearchParams(window.location.search);
  const nicheKey = params.get("nicho") || localStorage.getItem("prime_niche") || "esportes";
  const validNiche = window.PRIME_NICHES[nicheKey] ? nicheKey : "esportes";
  const niche = window.PRIME_NICHES[validNiche];

  const themeParam = params.get("theme");
  const savedTheme = localStorage.getItem("prime_theme");
  const theme = themeParam || savedTheme || niche.defaultTheme || "carbon";
  return { nicheKey: validNiche, niche, theme, shared: window.PRIME_SHARED };
};

window.buildPrimeWhatsApp = function (message) {
  return `https://wa.me/${window.PRIME_SHARED.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

window.showPrimeToast = function (text) {
  let el = document.getElementById("prime-global-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "prime-global-toast";
    el.className = "prime-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(window.__primeToastTimer);
  window.__primeToastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};

window.copyPrimeText = function (text, feedback) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => window.showPrimeToast(feedback || "Copiado!"),
      () => fallback(text, feedback)
    );
  } else {
    fallback(text, feedback);
  }
  function fallback(val, msg) {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    window.showPrimeToast(msg || "Copiado!");
  }
};
