package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.AreaResumo;
import br.unifsa.nextpath.model.CursoResumo;

import java.util.List;

/** Mesmas consultas de database/consultas.sql. */
public class JdbcRelatorioDao extends JdbcSupport implements RelatorioDao {

    private static final String CURSOS_E_CAMINHOS =
            "SELECT c.nome AS curso, a.nome AS area, COUNT(ca.id) AS total_caminhos "
            + "FROM curso c INNER JOIN area a ON a.id = c.area_id LEFT JOIN caminho ca ON ca.curso_id = c.id "
            + "GROUP BY c.id, c.nome, a.nome ";

    private static CursoResumo cursoResumo(java.sql.ResultSet rs) throws java.sql.SQLException {
        return new CursoResumo(rs.getString("curso"), rs.getString("area"), rs.getInt("total_caminhos"));
    }

    @Override
    public List<CursoResumo> cursosComTotalDeCaminhos() {
        return consultar(CURSOS_E_CAMINHOS + "ORDER BY a.nome, c.nome", JdbcRelatorioDao::cursoResumo);
    }

    @Override
    public List<AreaResumo> totaisPorArea() {
        return consultar("SELECT a.nome AS area, COUNT(c.id) AS total_cursos, SUM(c.carga_horaria) AS soma "
                        + "FROM area a INNER JOIN curso c ON c.area_id = a.id GROUP BY a.id, a.nome ORDER BY a.nome",
                rs -> new AreaResumo(rs.getString("area"), rs.getInt("total_cursos"), rs.getLong("soma")));
    }

    @Override
    public List<CursoResumo> cursosIncompletos(int minimoCaminhos) {
        return consultar(CURSOS_E_CAMINHOS + "HAVING COUNT(ca.id) < ? ORDER BY c.nome",
                JdbcRelatorioDao::cursoResumo, minimoCaminhos);
    }
}
