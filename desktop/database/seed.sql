-- Dados fictícios/ilustrativos para demonstração.
INSERT INTO area (nome) VALUES
 ('Tecnologia'), ('Humanas e Sociais'), ('Saúde'), ('Negócios'), ('Criação e Comunicação');

INSERT INTO curso (nome, resumo, descricao, carga_horaria, area_id) VALUES
 ('Engenharia de Software', 'Projetar, construir e manter sistemas.', 'Programação, lógica e trabalho em equipe.', 3200, 1),
 ('Direito', 'Entender as regras da sociedade e argumentar.', 'Leitura, escrita e debate em várias áreas do direito.', 3700, 2),
 ('Psicologia', 'Estudar comportamento, emoções e relações.', 'Ciência e escuta aplicadas à clínica, escola e trabalho.', 4000, 3),
 ('Administração', 'Organizar pessoas, dinheiro e processos.', 'Finanças, marketing, pessoas e operações.', 3000, 4),
 ('Design', 'Transformar ideias em soluções visuais.', 'Pesquisa, criação e portfólio.', 2800, 5);

INSERT INTO caminho (curso_id, nome, descricao, rotina) VALUES
 (1, 'Desenvolvimento Back-end', 'APIs, regras de negócio e bancos de dados.', 'Daily, código, testes, revisão de pull requests.'),
 (1, 'Front-end e Mobile', 'Telas e interações para web e celular.', 'Implementa protótipos e integra com APIs.'),
 (1, 'Qualidade e Testes (QA)', 'Garante que o software funcione antes do lançamento.', 'Planeja e executa testes, registra bugs.'),
 (1, 'Dados e Inteligência Artificial', 'Análises e modelos a partir de dados.', 'Limpa dados, treina modelos, apresenta resultados.'),
 (2, 'Advocacia', 'Representa pessoas e empresas em conflitos.', 'Atendimento, petições, audiências.'),
 (2, 'Carreiras Públicas Jurídicas', 'Magistratura, MP, defensorias e procuradorias.', 'Estudo para concursos ou análise de processos.'),
 (2, 'Direito Empresarial e Compliance', 'Contratos e regras para empresas.', 'Revisa contratos e mapeia riscos legais.'),
 (2, 'Direito Digital e Proteção de Dados', 'Privacidade e contratos digitais.', 'Adequação à LGPD e orientação a times técnicos.'),
 (3, 'Psicologia Clínica', 'Acompanhamento terapêutico.', 'Sessões, registros e supervisão.'),
 (3, 'Psicologia Organizacional', 'Pessoas e saúde emocional nas empresas.', 'Seleção, clima e treinamentos.'),
 (3, 'Psicologia Escolar', 'Apoio a estudantes, famílias e educadores.', 'Observação de turmas e ações de prevenção.'),
 (3, 'Neuropsicologia', 'Avaliação de atenção, memória e linguagem.', 'Aplica testes e escreve laudos.'),
 (4, 'Finanças e Controladoria', 'Planejar e controlar o dinheiro da organização.', 'Orçamentos, fluxo de caixa e relatórios.'),
 (4, 'Marketing e Vendas', 'Entender o público e apresentar produtos.', 'Planeja campanhas e analisa métricas.'),
 (4, 'Gestão de Pessoas', 'Entrada, aprendizado e crescimento de pessoas.', 'Recrutamento, treinamentos e avaliações.'),
 (4, 'Empreendedorismo', 'Transformar uma ideia em negócio.', 'Valida ideias, vende e controla o caixa.'),
 (5, 'Design de Produto Digital (UX/UI)', 'Aplicativos e sites centrados em quem usa.', 'Pesquisa, fluxos, protótipos e testes.'),
 (5, 'Design Gráfico e Identidade Visual', 'Imagem de marcas e materiais.', 'Briefing, ideias, propostas e arquivos finais.'),
 (5, 'Motion Design', 'Animações, vinhetas e vídeos.', 'Storyboard, animação e renderização.'),
 (5, 'Direção de Arte', 'Visual de campanhas publicitárias.', 'Conceito, produção e apresentação a clientes.');
