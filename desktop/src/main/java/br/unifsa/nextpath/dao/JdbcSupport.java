package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.config.ConexaoBanco;
import br.unifsa.nextpath.exception.DaoException;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/**
 * Infraestrutura JDBC compartilhada: abre/fecha conexão, preenche parâmetros e converte
 * exceções SQL em {@link DaoException}. SQL sempre parametrizado (PreparedStatement).
 */
abstract class JdbcSupport {

    /** Converte a linha atual do ResultSet em objeto. */
    @FunctionalInterface
    protected interface RowMapper<R> {
        R map(ResultSet rs) throws SQLException;
    }

    protected <R> List<R> consultar(String sql, RowMapper<R> mapper, Object... params) {
        try (Connection c = ConexaoBanco.getInstance().getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {
            preencher(ps, params);
            try (ResultSet rs = ps.executeQuery()) {
                List<R> lista = new ArrayList<>();
                while (rs.next()) lista.add(mapper.map(rs));
                return lista;
            }
        } catch (SQLException e) {
            throw new DaoException("Erro ao consultar o banco", e);
        }
    }

    /** Executa INSERT/UPDATE/DELETE e devolve o id gerado (ou 0 se não houver). */
    protected int executar(String sql, Object... params) {
        try (Connection c = ConexaoBanco.getInstance().getConnection();
             PreparedStatement ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            preencher(ps, params);
            ps.executeUpdate();
            try (ResultSet keys = ps.getGeneratedKeys()) {
                return keys.next() ? keys.getInt(1) : 0;
            }
        } catch (SQLException e) {
            throw new DaoException(traduzir(e), e);
        }
    }

    private static void preencher(PreparedStatement ps, Object[] params) throws SQLException {
        for (int i = 0; i < params.length; i++) ps.setObject(i + 1, params[i]);
    }

    /** Mensagens amigáveis para erros de integridade mais comuns (SQLSTATE 23xxx). */
    private static String traduzir(SQLException e) {
        String estado = e.getSQLState() == null ? "" : e.getSQLState();
        return switch (estado) {
            case "23505" -> "Já existe um registro com esse nome.";
            case "23503" -> "Operação bloqueada: existem registros relacionados.";
            case "23514" -> "Algum valor informado é inválido.";
            default -> "Erro ao gravar no banco";
        };
    }
}
