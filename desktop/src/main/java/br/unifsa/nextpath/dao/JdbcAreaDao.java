package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Area;

import java.sql.ResultSet;
import java.sql.SQLException;

public class JdbcAreaDao extends JdbcDao<Area> implements AreaDao {
    @Override
    protected String sqlSelect() { return "SELECT id, nome FROM area"; }

    @Override
    protected Area mapear(ResultSet rs) throws SQLException {
        return new Area(rs.getInt("id"), rs.getString("nome"));
    }

    @Override
    public Area inserir(Area a) {
        a.setId(executar("INSERT INTO area (nome) VALUES (?)", a.getNome()));
        return a;
    }

    @Override
    public void atualizar(Area a) { executar("UPDATE area SET nome = ? WHERE id = ?", a.getNome(), a.getId()); }

    @Override
    public void excluir(int id) { executar("DELETE FROM area WHERE id = ?", id); }
}
