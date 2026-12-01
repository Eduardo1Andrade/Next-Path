-- =====================================================================
-- NextPath - Script de criação do banco (PostgreSQL)
-- Como executar:
--   1) Crie o banco (uma vez):  CREATE DATABASE nextpath ENCODING 'UTF8';
--   2) Conecte nele:            \c nextpath
--   3) Rode este arquivo:       \i 01_script_banco.sql
-- O script pode ser executado várias vezes: ele recria tudo do zero.
-- =====================================================================

DROP TABLE IF EXISTS historico_acesso;
DROP TABLE IF EXISTS caminho;
DROP TABLE IF EXISTS curso;
DROP TABLE IF EXISTS usuario;
DROP TABLE IF EXISTS categoria;

-- ---------------------------------------------------------------------
-- TABELAS
-- ---------------------------------------------------------------------

CREATE TABLE categoria (
    categoria_id SERIAL       PRIMARY KEY,
    nome         VARCHAR(80)  NOT NULL UNIQUE
);

CREATE TABLE usuario (
    usuario_id SERIAL       PRIMARY KEY,
    nome       VARCHAR(100) NOT NULL,
    email      VARCHAR(120) NOT NULL UNIQUE,
    senha      VARCHAR(100) NOT NULL,
    tipo       VARCHAR(10)  NOT NULL DEFAULT 'COMUM'
               CHECK (tipo IN ('COMUM', 'ADMIN'))
);

CREATE TABLE curso (
    curso_id     SERIAL       PRIMARY KEY,
    nome         VARCHAR(100) NOT NULL UNIQUE,
    descricao    TEXT,
    categoria_id INT          NOT NULL,
    CONSTRAINT fk_curso_categoria
        FOREIGN KEY (categoria_id) REFERENCES categoria (categoria_id)
        ON DELETE RESTRICT
);

CREATE TABLE caminho (
    caminho_id SERIAL       PRIMARY KEY,
    curso_id   INT          NOT NULL,
    nome       VARCHAR(100) NOT NULL,
    descricao  TEXT,
    rotina     TEXT,
    CONSTRAINT fk_caminho_curso
        FOREIGN KEY (curso_id) REFERENCES curso (curso_id)
        ON DELETE CASCADE
);

CREATE TABLE historico_acesso (
    historico_id SERIAL    PRIMARY KEY,
    usuario_id   INT       NOT NULL,
    curso_id     INT       NOT NULL,
    data_acesso  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_historico_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario (usuario_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_historico_curso
        FOREIGN KEY (curso_id) REFERENCES curso (curso_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_caminho_curso     ON caminho (curso_id);
CREATE INDEX idx_historico_usuario ON historico_acesso (usuario_id);
CREATE INDEX idx_historico_curso   ON historico_acesso (curso_id);

-- ---------------------------------------------------------------------
-- DADOS INICIAIS
-- (senhas em texto puro apenas porque este é um MVP acadêmico)
-- ---------------------------------------------------------------------

INSERT INTO categoria (nome) VALUES
    ('Tecnologia'),
    ('Saúde'),
    ('Negócios'),
    ('Educação');

INSERT INTO usuario (nome, email, senha, tipo) VALUES
    ('Administrador', 'admin@nextpath.com', 'admin123', 'ADMIN'),
    ('Maria Teste',   'maria@email.com',    '123456',   'COMUM');

INSERT INTO curso (nome, descricao, categoria_id)
SELECT v.nome, v.descricao, c.categoria_id
FROM (VALUES
    ('Engenharia de Software',
     'Formação voltada ao projeto, desenvolvimento e manutenção de sistemas de software.',
     'Tecnologia'),
    ('Enfermagem',
     'Formação voltada ao cuidado, à prevenção e à recuperação da saúde das pessoas.',
     'Saúde'),
    ('Administração',
     'Formação voltada à gestão de pessoas, recursos e processos nas organizações.',
     'Negócios'),
    ('Pedagogia',
     'Formação voltada ao ensino, à aprendizagem e à gestão de ambientes educacionais.',
     'Educação')
) AS v(nome, descricao, categoria)
JOIN categoria c ON c.nome = v.categoria;

-- RG002: todo curso inicia com pelo menos 4 caminhos de atuação
INSERT INTO caminho (curso_id, nome, descricao, rotina)
SELECT c.curso_id, v.nome, v.descricao, v.rotina
FROM (VALUES
    ('Engenharia de Software', 'Desenvolvedor Back-end',
     'Constrói a lógica, as APIs e a integração com bancos de dados.',
     'Programar, revisar código, escrever testes e participar de reuniões diárias.'),
    ('Engenharia de Software', 'Desenvolvedor Front-end',
     'Cria as interfaces com as quais o usuário interage.',
     'Implementar telas, ajustar usabilidade e alinhar o visual com o time de design.'),
    ('Engenharia de Software', 'Analista de Qualidade (QA)',
     'Garante que o software funcione como esperado antes da entrega.',
     'Planejar e executar testes, registrar falhas e validar correções.'),
    ('Engenharia de Software', 'Arquiteto de Software',
     'Define a estrutura técnica e as boas práticas dos sistemas.',
     'Desenhar soluções, avaliar tecnologias e orientar as equipes de desenvolvimento.'),

    ('Enfermagem', 'Enfermeiro Hospitalar',
     'Atua no cuidado direto a pacientes internados.',
     'Plantões, administração de medicamentos e acompanhamento de pacientes.'),
    ('Enfermagem', 'Enfermeiro da Saúde da Família',
     'Atua na prevenção e no acompanhamento de comunidades.',
     'Consultas, visitas domiciliares e campanhas de vacinação.'),
    ('Enfermagem', 'Enfermeiro Obstetra',
     'Acompanha gestantes no pré-natal, parto e pós-parto.',
     'Consultas pré-natais, assistência ao parto e orientação às famílias.'),
    ('Enfermagem', 'Docente em Enfermagem',
     'Forma novos profissionais da área da saúde.',
     'Preparar aulas, orientar estágios e avaliar estudantes.'),

    ('Administração', 'Analista Financeiro',
     'Controla e analisa as finanças da organização.',
     'Elaborar relatórios, projetar fluxo de caixa e apoiar decisões de investimento.'),
    ('Administração', 'Gestor de Projetos',
     'Coordena equipes, prazos e entregas.',
     'Planejar cronogramas, acompanhar indicadores e alinhar expectativas com clientes.'),
    ('Administração', 'Analista de Recursos Humanos',
     'Cuida da seleção, do desenvolvimento e da retenção de pessoas.',
     'Conduzir entrevistas, organizar treinamentos e acompanhar o clima organizacional.'),
    ('Administração', 'Empreendedor',
     'Cria e gerencia o próprio negócio.',
     'Prospectar clientes, gerir o caixa e tomar decisões estratégicas.'),

    ('Pedagogia', 'Professor da Educação Infantil',
     'Atua no desenvolvimento de crianças na primeira infância.',
     'Planejar atividades lúdicas, observar o desenvolvimento e dialogar com as famílias.'),
    ('Pedagogia', 'Professor dos Anos Iniciais',
     'Alfabetiza e ensina as bases do conhecimento no ensino fundamental.',
     'Preparar aulas, corrigir atividades e acompanhar o aprendizado da turma.'),
    ('Pedagogia', 'Coordenador Pedagógico',
     'Apoia professores e acompanha o projeto pedagógico da escola.',
     'Orientar docentes, analisar resultados e organizar formações.'),
    ('Pedagogia', 'Pedagogo Empresarial',
     'Atua em treinamento e desenvolvimento dentro de empresas.',
     'Mapear necessidades de capacitação e criar programas de treinamento.')
) AS v(curso, nome, descricao, rotina)
JOIN curso c ON c.nome = v.curso;

-- Acessos de exemplo, para testar a tela "Minha Jornada"
INSERT INTO historico_acesso (usuario_id, curso_id, data_acesso)
SELECT u.usuario_id, c.curso_id, v.data_acesso::timestamp
FROM (VALUES
    ('maria@email.com', 'Engenharia de Software', '2026-11-20 09:15:00'),
    ('maria@email.com', 'Engenharia de Software', '2026-11-25 19:40:00'),
    ('maria@email.com', 'Administração',           '2026-11-26 14:05:00'),
    ('maria@email.com', 'Pedagogia',               '2026-11-28 10:30:00')
) AS v(email, curso, data_acesso)
JOIN usuario u ON u.email = v.email
JOIN curso   c ON c.nome  = v.curso;
