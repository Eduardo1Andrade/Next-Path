package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Entidade;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

/** Base dos DAOs de entidade: as subclasses só escrevem o SQL e o mapeamento de linha. */
public abstract class JdbcDao<T extends Entidade> extends JdbcSupport implements Dao<T> {

    protected abstract String sqlSelect();      // SELECT sem WHERE
    protected abstract T mapear(ResultSet rs) throws SQLException;

    @Override
    public List<T> listarTodos() {
        return consultar(sqlSelect() + " ORDER BY 1", this::mapear);
    }

    @Override
    public Optional<T> buscarPorId(int id) {
        return consultar(sqlSelect() + " WHERE id = ?", this::mapear, id).stream().findFirst();
    }
}
