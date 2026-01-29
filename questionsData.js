export const questions = [
  // ===== PERFIL =====
  {
    id: 1,
    area: "perfil",
    type: "text",
    label: "Nome completo",
    placeholder: "Digite seu nome",
  },
  {
    id: 2,
    area: "perfil",
    type: "radio",
    label: "Objetivo principal",
    options: ["ITA", "IME", "AFA", "EN", "Engenharias Federais"],
  },
  {
    id: 3,
    area: "perfil",
    type: "select",
    label: "Fase atual",
    options: ["Ensino Médio", "Terceirão", "Cursinho", "Veterano"],
  },

  // ===== MATEMÁTICA =====
  {
    id: 4,
    area: "matematica",
    type: "radio",
    label: "Nível em Matemática",
    weight: { Básico: 1, Intermediário: 2, Avançado: 3, Olímpico: 4 },
    options: ["Básico", "Intermediário", "Avançado", "Olímpico"],
  },
  {
    id: 5,
    area: "matematica",
    type: "checkbox",
    label: "Dificuldades em Matemática",
    options: [
      "Funções",
      "Trigonometria",
      "Geometria",
      "Vetores",
      "Probabilidade",
      "Complexos",
    ],
  },

  // ===== FÍSICA =====
  {
    id: 6,
    area: "fisica",
    type: "radio",
    label: "Nível em Física",
    weight: { Básico: 1, Intermediário: 2, Avançado: 3, Olímpico: 4 },
    options: ["Básico", "Intermediário", "Avançado", "Olímpico"],
  },
  {
    id: 7,
    area: "fisica",
    type: "checkbox",
    label: "Dificuldades em Física",
    options: [
      "Mecânica",
      "Termodinâmica",
      "Ondulatória",
      "Eletrostática",
      "Eletrodinâmica",
      "Magnetismo",
    ],
  },

  // ===== QUÍMICA =====
  {
    id: 8,
    area: "quimica",
    type: "radio",
    label: "Nível em Química",
    weight: { Básico: 1, Intermediário: 2, Avançado: 3 },
    options: ["Básico", "Intermediário", "Avançado"],
  },
  {
    id: 9,
    area: "quimica",
    type: "checkbox",
    label: "Dificuldades em Química",
    options: [
      "Estequiometria", 
      "Termoquímica", 
      "Equilíbrio", 
      "Orgânica"],
  },

  // ===== ROTINA =====
  {
    id: 10,
    area: "rotina",
    type: "radio",
    label: "Horas líquidas por dia",
    weight: { "<2h": 1, "2–4h": 2, "4–6h": 3, ">6h": 4 },
    options: ["<2h", "2–4h", "4–6h", ">6h"],
  },
  {
    id: 11,
    area: "rotina",
    type: "radio",
    label: "Simulados",
    weight: { Nunca: 1, Raro: 2, Mensal: 3, Frequente: 4 },
    options: ["Nunca", "Raro", "Mensal", "Frequente"],
  },

  // ===== PSICOLÓGICO =====
  {
    id: 12,
    area: "psicologico",
    type: "radio",
    label: "Em prova difícil",
    weight: { Calmo: 3, Ansioso: 2, Travamento: 1 },
    options: ["Calmo", "Ansioso", "Travamento"],
  },
];
