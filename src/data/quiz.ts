export interface QuizOption {
  label: string;
  interesses: string[];
}
export interface QuizQuestion {
  pergunta: string;
  opcoes: QuizOption[];
}

// Regra: cada resposta soma 1 ponto a cada interesse listado. Os 3 interesses com mais pontos viram o seu perfil.
export const quiz: QuizQuestion[] = [
  {
    pergunta: 'Em um projeto em grupo, qual papel você assume mais naturalmente?',
    opcoes: [
      { label: 'Montar a solução e fazer funcionar', interesses: ['tecnologia', 'logica'] },
      { label: 'Ter a ideia e cuidar do visual', interesses: ['criatividade', 'comunicacao'] },
      { label: 'Ouvir todo mundo e resolver conflitos', interesses: ['pessoas', 'saude'] },
      { label: 'Organizar prazos e tomar decisões', interesses: ['negocios', 'logica'] },
    ],
  },
  {
    pergunta: 'Qual assunto você abriria no tempo livre?',
    opcoes: [
      { label: 'Como um aplicativo ou jogo é feito', interesses: ['tecnologia', 'criatividade'] },
      { label: 'Casos de justiça e debates sociais', interesses: ['justica', 'comunicacao'] },
      { label: 'Comportamento humano e saúde mental', interesses: ['pessoas', 'saude'] },
      { label: 'Como empresas e negócios crescem', interesses: ['negocios', 'pessoas'] },
    ],
  },
  {
    pergunta: 'Que tipo de desafio te anima mais?',
    opcoes: [
      { label: 'Encontrar o erro em um quebra-cabeça lógico', interesses: ['logica', 'tecnologia'] },
      { label: 'Defender uma opinião com bons argumentos', interesses: ['justica', 'comunicacao'] },
      { label: 'Criar algo do zero, sem regras', interesses: ['criatividade'] },
      { label: 'Ajudar alguém a superar uma dificuldade', interesses: ['pessoas', 'saude'] },
    ],
  },
  {
    pergunta: 'Como você imagina o seu dia de trabalho ideal?',
    opcoes: [
      { label: 'Concentrado, resolvendo problemas complexos', interesses: ['logica', 'tecnologia'] },
      { label: 'Conversando e acompanhando pessoas', interesses: ['pessoas', 'comunicacao'] },
      { label: 'Variado, com projetos criativos e prazos', interesses: ['criatividade', 'negocios'] },
      { label: 'Lendo, escrevendo e analisando situações', interesses: ['justica', 'logica'] },
    ],
  },
];
