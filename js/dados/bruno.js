var stdin_default = {
  id: "bruno",
  nome: "Bruno",
  hero: {
    titulo: "Designer de produto que programa.",
    linha: "Desenho o sistema, escrevo o front e ponho agentes de IA pra construir junto. Escolha um projeto: o site inteiro vira ele."
  },
  sistema: {
    cores: [
      { nome: "Prancha", hex: "#F5F5F5", papel: "fundo, o cinza de ferramenta de design" },
      { nome: "Frame", hex: "#FFFFFF", papel: "superfície" },
      { nome: "Tinta", hex: "#1E1E1E", papel: "texto e botão" },
      { nome: "Nota", hex: "#6E6E6E", papel: "texto de apoio" },
      { nome: "Seleção", hex: "#0D99FF", papel: "caixa de seleção, alças e foco" }
    ],
    tipo: { familia: "Instrument Sans", pesos: "600 nos títulos (largura 82), 400 e 500 no texto", obs: "uma família só, variável" },
    forma: { raio: "0 a 8 px", borda: "1 px", sombra: "quase nenhuma", degrau: "0", obs: "frames retos, como na prancha" },
    gesto: "Os frames dos projetos e os quatro agentes que aplicam cada um."
  },
  fontes: [{ familia: "Instrument Sans", peso: 600 }, { familia: "Instrument Sans", peso: 400 }],
  linhas: {
    cor: "Cor: prancha #F5F5F5, tinta #1E1E1E",
    tipo: "Tipo: Instrument Sans 600, largura 82",
    forma: "Forma: frames retos, cantos de 8 px",
    conteudo: "Conteúdo: índice dos trabalhos"
  },
  // ── bio ──────────────────────────────────────────────────────────────────────────────────
  pessoa: {
    nome: "Bruno Medeiros de Oliveira",
    cidade: "Brasília, DF",
    email: "bruno.med.oliv@gmail.com",
    github: "https://github.com/brunomed",
    linkedin: "https://www.linkedin.com/in/bruno-medeiros-630785205/",
    curriculo: "curriculo/Bruno-Medeiros-Curriculo.pdf"
  },
  trajetoria: [
    { onde: "STUD (Genius Tech)", papel: "Cofundador e CDO (Chief Design Officer)", quando: "12/2025 – hoje" },
    { onde: "Spryte Labs", papel: "UI/UX Designer & Software Engineer, Nova York, remoto", quando: "03/2024 – hoje" },
    { onde: "App de sono", papel: "Desenvolvimento do produto, 108 PRs mesclados", quando: "12/2025 – 08/2026" },
    { onde: "Orc'estra Gamificação", papel: "Empresa júnior da UnB, de trainee a gerente de projetos", quando: "2022 – 2024" },
    { onde: "UnB", papel: "Monitor de Algoritmos e Programação de Computadores", quando: "2022" }
  ],
  formacao: "Engenharia de Software, UnB. Colação em 04/11/2026.",
  idiomas: "Inglês (CIL, desde 2021) e espanhol (CIL, 2022).",
  natacao: "Nadador de 2012 a 2024, federado desde 2017, 50 m peito, em competições regionais e nacionais.",
  comeco: [
    { nome: "Vambora!", ano: "2022", linha: "Caronas entre alunos da UnB, num time de sete: o protótipo de baixa fidelidade e as rotas de usuário e de carona no back-end." },
    { nome: "Tabeçai", ano: "2023", linha: "Fluxo de caixa pra lojas de açaí, na disciplina de Requisitos: a página de login e o modal de alerta." },
    { nome: "Au Encontro!", ano: "2023", linha: "App sem fins lucrativos pra reunir quem perdeu, achou ou quer ajudar a achar um animal. Concebi e gerenciei na empresa júnior." },
    { nome: "Instituto Butantan", ano: "Estudo", linha: "Redesign pessoal do site: consistência, notícias com imagem e autor, e o “Fato ou Fake” como jogo. Sem vínculo com o instituto." },
    { nome: "AliExpress", ano: "Estudo", linha: "Meu primeiro design, em grupo, na disciplina de IHC: consistência e reconhecimento em vez de lembrança. Sem vínculo com a marca." }
  ],
  como: [
    {
      titulo: "Protótipo é código.",
      prova: "Na Spryte, cada pauta vira uma demo navegável antes de virar produto.",
      detalhe: "A pauta do standup vira primeiro uma tela em código com dados inventados, vai pra uma prévia, é revisada e só então vira PR no produto."
    },
    {
      titulo: "Sistema antes de tela: cor, tipo e forma.",
      prova: "Este site troca as três camadas separadas, região por região.",
      detalhe: "Na Spryte escrevi os princípios do console: cinco papéis de texto, grade de 4 px, tempos de movimento e a regra do (i). No STUD, a paleta, a tipografia e a regra de cor 60/30/10 viraram o manual de marca."
    },
    {
      titulo: "Agentes com regra e revisão.",
      prova: "214 PRs mesclados, lidos no GitHub em 03/12/2026.",
      detalhe: "Lotes noturnos com uma worktree por tarefa e regras escritas: nunca mesclar, nunca publicar. Um revisor que nunca viu a peça caça defeito antes de qualquer coisa ir ao ar."
    }
  ]
};
export {
  stdin_default as default
};
