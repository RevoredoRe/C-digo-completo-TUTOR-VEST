export const students = [
  {
    id: 1,
    nome: 'João Silva',
    ano: '3º Médio',
    idade: 17,
    distancia: 'Mora perto',
    horasEstudo: 4,
    disciplinaFavorita: 'Matemática',
    disciplinaDificuldade: 'Física',
    progresso: 75,
    metaVestibular: 'Medicina - UFPE',
    historicoSimulados: [
      { data: '15/10/2025', acertos: 85, total: 100 },
      { data: '20/11/2025', acertos: 90, total: 100 }
    ]
  },
  {
    id: 2,
    nome: 'Maria Oliveira',
    ano: '2º Médio',
    idade: 16,
    distancia: 'Mora longe',
    horasEstudo: 3,
    disciplinaFavorita: 'Química',
    disciplinaDificuldade: 'Matemática',
    progresso: 60,
    metaVestibular: 'Engenharia - UPE',
    historicoSimulados: [
      { data: '10/10/2025', acertos: 70, total: 100 }
    ]
  },
  {
    id: 3,
    nome: 'Pedro Costa',
    ano: '1º Médio',
    idade: 15,
    distancia: 'Mora perto',
    horasEstudo: 3,
    disciplinaFavorita: 'História',
    disciplinaDificuldade: 'Química',
    progresso: 55,
    metaVestibular: 'Direito - UFPE',
    historicoSimulados: [
      { data: '18/10/2025', acertos: 65, total: 100 }
    ]
  }
];

export const tutors = [
  {
    id: 1,
    nome: 'Carlos Eduardo',
    especialidade: 'Exatas',
    aprovacao: 'Medicina - UFPE 2024',
    alunosAtendidos: 12,
    avaliacaoMedia: 4.8
  },
  {
    id: 2,
    nome: 'Ana Paula Santos',
    especialidade: 'Humanas',
    aprovacao: 'Direito - UFPE 2023',
    alunosAtendidos: 10,
    avaliacaoMedia: 4.9
  }
];

export const atividades = [
  {
    id: 1,
    titulo: 'Lista de Física - Cinemática',
    prazo: '20/01/2026',
    status: 'pendente',
    questoes: 15
  },
  {
    id: 2,
    titulo: 'Revisão Matemática - Funções',
    prazo: '18/01/2026',
    status: 'concluida',
    questoes: 20
  },
  {
    id: 3,
    titulo: 'Química - Tabela Periódica',
    prazo: '22/01/2026',
    status: 'pendente',
    questoes: 10
  }
];

export const relatorios = [
  {
    id: 1,
    tipo: 'Consultoria de Matemática',
    data: '18/12/2024',
    tutor: 'Carlos Eduardo',
    descricao: 'Aluno demonstrou excelente compreensão de funções quadráticas. Recomendado avançar para logaritmos.',
    status: 'positivo'
  },
  {
    id: 2,
    tipo: 'Revisão de Física',
    data: '16/12/2024',
    tutor: 'Carlos Eduardo',
    descricao: 'Trabalhamos cinemática. Aluno precisa reforçar exercícios de gráficos. Lista enviada.',
    status: 'atencao'
  }
];