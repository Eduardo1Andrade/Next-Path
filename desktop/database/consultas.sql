-- Consultas complexas usadas pelo sistema (RelatorioDao).

-- 1) Cursos com área e total de caminhos (INNER JOIN + LEFT JOIN + GROUP BY + COUNT)
SELECT c.nome AS curso, a.nome AS area, COUNT(ca.id) AS total_caminhos
FROM curso c
INNER JOIN area a ON a.id = c.area_id
LEFT JOIN caminho ca ON ca.curso_id = c.id
GROUP BY c.id, c.nome, a.nome
ORDER BY a.nome, c.nome;

-- 2) Totais por área: nº de cursos e soma da carga horária (INNER JOIN + GROUP BY + COUNT + SUM)
SELECT a.nome AS area, COUNT(c.id) AS total_cursos, SUM(c.carga_horaria) AS soma_carga_horaria
FROM area a
INNER JOIN curso c ON c.area_id = a.id
GROUP BY a.id, a.nome
ORDER BY a.nome;

-- 3) Cursos que ainda não são publicáveis: menos de 4 caminhos (HAVING)
SELECT c.nome AS curso, a.nome AS area, COUNT(ca.id) AS total_caminhos
FROM curso c
INNER JOIN area a ON a.id = c.area_id
LEFT JOIN caminho ca ON ca.curso_id = c.id
GROUP BY c.id, c.nome, a.nome
HAVING COUNT(ca.id) < 4
ORDER BY c.nome;
