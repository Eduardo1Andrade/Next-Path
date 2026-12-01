package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Area;
import br.unifsa.nextpath.model.Caminho;
import br.unifsa.nextpath.model.Curso;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

public class JdbcCaminhoDao extends JdbcDao<Caminho> implements CaminhoDao {
    @Override
    protected String sqlSelect() {
        return "SELECT ca.id, ca.nome, ca.descricao, ca.rotina, c.id AS curso_id, c.nome AS curso_nome, "
                + "c.carga_horaria, a.id AS area_id, a.nome AS area_nome "
                + "FROM caminho ca INNER JOIN curso c ON c.id = ca.curso_id INNER JOIN area a ON a.id = c.area_id";
    }

    @Override
    protected Caminho mapear(ResultSet rs) throws SQLException {
        Area area = new Area(rs.getInt("area_id"), rs.getString("area_nome"));
        Curso curso = new Curso(rs.getInt("curso_id"), rs.getString("curso_nome"), "", "", rs.getInt("carga_horaria"), area);
        return new Caminho(rs.getInt("id"), rs.getString("nome"), rs.getString("descricao"), rs.getString("rotina"), curso);
    }

    @Override
    public Optional<Caminho> buscarPorId(int id) {
        return consultar(sqlSelect() + " WHERE ca.id = ?", this::mapear, id).stream().findFirst();
    }

    @Override
    public List<Caminho> listarTodos() {
        return consultar(sqlSelect() + " ORDER BY c.nome, ca.nome", this::mapear);
    }

    @Override
    public List<Caminho> listarPorCurso(int cursoId) {
        return consultar(sqlSelect() + " WHERE ca.curso_id = ? ORDER BY ca.nome", this::mapear, cursoId);
    }

    @Override
    public int contarPorCurso(int cursoId) {
        return consultar("SELECT COUNT(*) AS total FROM caminho WHERE curso_id = ?", rs -> rs.getInt("total"), cursoId).get(0);
    }

    @Override
    public Caminho inserir(Caminho c) {
        c.setId(executar("INSERT INTO caminho (curso_id, nome, descricao, rotina) VALUES (?, ?, ?, ?)",
                c.getCurso().getId(), c.getNome(), c.getDescricaoTexto(), c.getRotina()));
        return c;
    }

    @Override
    public void atualizar(Caminho c) {
        executar("UPDATE caminho SET curso_id = ?, nome = ?, descricao = ?, rotina = ? WHERE id = ?",
                c.getCurso().getId(), c.getNome(), c.getDescricaoTexto(), c.getRotina(), c.getId());
    }

    @Override
    public void excluir(int id) { executar("DELETE FROM caminho WHERE id = ?", id); }
}
