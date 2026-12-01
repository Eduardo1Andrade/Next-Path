package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Area;
import br.unifsa.nextpath.model.Curso;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

public class JdbcCursoDao extends JdbcDao<Curso> implements CursoDao {
    @Override
    protected String sqlSelect() {
        return "SELECT c.id, c.nome, c.resumo, c.descricao, c.carga_horaria, a.id AS area_id, a.nome AS area_nome "
                + "FROM curso c INNER JOIN area a ON a.id = c.area_id";
    }

    @Override
    protected Curso mapear(ResultSet rs) throws SQLException {
        Area area = new Area(rs.getInt("area_id"), rs.getString("area_nome"));
        return new Curso(rs.getInt("id"), rs.getString("nome"), rs.getString("resumo"),
                rs.getString("descricao"), rs.getInt("carga_horaria"), area);
    }

    // sobrescreve para qualificar o id (a consulta base tem JOIN e "id" ficaria ambíguo)
    @Override
    public Optional<Curso> buscarPorId(int id) {
        return consultar(sqlSelect() + " WHERE c.id = ?", this::mapear, id).stream().findFirst();
    }

    @Override
    public List<Curso> listarTodos() {
        return consultar(sqlSelect() + " ORDER BY c.nome", this::mapear);
    }

    @Override
    public Curso inserir(Curso c) {
        c.setId(executar("INSERT INTO curso (nome, resumo, descricao, carga_horaria, area_id) VALUES (?, ?, ?, ?, ?)",
                c.getNome(), c.getResumo(), c.getDescricaoTexto(), c.getCargaHoraria(), c.getArea().getId()));
        return c;
    }

    @Override
    public void atualizar(Curso c) {
        executar("UPDATE curso SET nome = ?, resumo = ?, descricao = ?, carga_horaria = ?, area_id = ? WHERE id = ?",
                c.getNome(), c.getResumo(), c.getDescricaoTexto(), c.getCargaHoraria(), c.getArea().getId(), c.getId());
    }

    @Override
    public void excluir(int id) { executar("DELETE FROM curso WHERE id = ?", id); }
}
