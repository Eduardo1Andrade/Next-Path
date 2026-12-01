-- =====================================================================
-- NextPath - Consultas complexas utilizadas no sistema
-- Os "?" são parâmetros dos PreparedStatement (JDBC).
-- =====================================================================


-- ---------------------------------------------------------------------
-- C1) Lista de cursos com categoria e quantidade de caminhos
--     Usada em: CursoDAO.listar()  (tela de cursos)
--     Conceitos: INNER JOIN, LEFT JOIN, COUNT, GROUP BY
-- ---------------------------------------------------------------------
SELECT c.curso_id,
       c.nome,
       c.descricao,
       cat.categoria_id,
       cat.nome AS categoria,
       COUNT(cam.caminho_id) AS total_caminhos
FROM curso c
INNER JOIN categoria cat ON cat.categoria_id = c.categoria_id
LEFT  JOIN caminho   cam ON cam.curso_id     = c.curso_id
GROUP BY c.curso_id, c.nome, c.descricao, cat.categoria_id, cat.nome
ORDER BY c.nome;


-- ---------------------------------------------------------------------
-- C2) Detalhe de um curso com sua categoria
--     Usada em: CursoDAO.buscarPorId(id)
--     Conceito: INNER JOIN
-- ---------------------------------------------------------------------
SELECT c.curso_id,
       c.nome,
       c.descricao,
       cat.categoria_id,
       cat.nome AS categoria
FROM curso c
INNER JOIN categoria cat ON cat.categoria_id = c.categoria_id
WHERE c.curso_id = ?;


-- ---------------------------------------------------------------------
-- C3) Caminhos de atuação de um curso
--     Usada em: CursoDAO.listarCaminhos(cursoId)
-- ---------------------------------------------------------------------
SELECT caminho_id, nome, descricao, rotina
FROM caminho
WHERE curso_id = ?
ORDER BY nome;


-- ---------------------------------------------------------------------
-- C4) Jornada do usuário: cursos acessados e data de cada acesso
--     Usada em: HistoricoDAO.listarPorUsuario(usuarioId)
--     Conceito: INNER JOIN (3 tabelas)
-- ---------------------------------------------------------------------
SELECT h.historico_id,
       h.data_acesso,
       c.curso_id,
       c.nome AS curso,
       cat.nome AS categoria
FROM historico_acesso h
INNER JOIN curso     c   ON c.curso_id      = h.curso_id
INNER JOIN categoria cat ON cat.categoria_id = c.categoria_id
WHERE h.usuario_id = ?
ORDER BY h.data_acesso DESC;


-- ---------------------------------------------------------------------
-- C5) Quantas vezes o usuário acessou cada curso
--     Usada em: HistoricoDAO.contarPorCurso(usuarioId)
--     Conceitos: INNER JOIN, COUNT, GROUP BY
-- ---------------------------------------------------------------------
SELECT c.nome AS curso,
       COUNT(*) AS acessos
FROM historico_acesso h
INNER JOIN curso c ON c.curso_id = h.curso_id
WHERE h.usuario_id = ?
GROUP BY c.nome
ORDER BY acessos DESC, c.nome;


-- ---------------------------------------------------------------------
-- C6) Total de acessos do usuário (soma das contagens por curso)
--     Usada em: HistoricoDAO.totalAcessos(usuarioId)
--     Conceitos: SUM sobre subconsulta com COUNT e GROUP BY
--     COALESCE devolve 0 quando o usuário ainda não acessou nada.
-- ---------------------------------------------------------------------
SELECT COALESCE(SUM(t.acessos), 0) AS total_acessos
FROM (
    SELECT h.curso_id, COUNT(*) AS acessos
    FROM historico_acesso h
    WHERE h.usuario_id = ?
    GROUP BY h.curso_id
) AS t;


-- ---------------------------------------------------------------------
-- Consultas de apoio (CRUD simples, apenas para referência)
-- ---------------------------------------------------------------------

-- Categorias para o ComboBox do formulário de curso
-- SELECT categoria_id, nome FROM categoria ORDER BY nome;

-- Login: UsuarioDAO.buscarPorEmailSenha(email, senha)
-- SELECT usuario_id, nome, email, senha, tipo
-- FROM usuario WHERE email = ? AND senha = ?;

-- Registrar acesso: HistoricoDAO.registrar(h)
-- INSERT INTO historico_acesso (usuario_id, curso_id) VALUES (?, ?);
