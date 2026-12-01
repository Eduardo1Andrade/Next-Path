package br.unifsa.nextpath.config;

import br.unifsa.nextpath.exception.DaoException;

import java.io.IOException;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/**
 * Padrão Singleton: uma única instância guarda a configuração do banco.
 * Cada chamada a {@link #getConnection()} abre uma conexão nova, fechada pelo DAO (try-with-resources).
 * Variáveis de ambiente NEXTPATH_DB_URL / _USER / _PASSWORD sobrescrevem o db.properties.
 */
public final class ConexaoBanco {
    private static final ConexaoBanco INSTANCIA = new ConexaoBanco();

    private final String url;
    private final String usuario;
    private final String senha;

    private ConexaoBanco() {
        Properties p = new Properties();
        try (InputStream in = ConexaoBanco.class.getResourceAsStream("/db.properties")) {
            if (in != null) p.load(in);
        } catch (IOException e) {
            throw new DaoException("Não foi possível ler db.properties", e);
        }
        url = valor("NEXTPATH_DB_URL", p.getProperty("db.url", "jdbc:postgresql://localhost:5432/nextpath"));
        usuario = valor("NEXTPATH_DB_USER", p.getProperty("db.user", "postgres"));
        senha = valor("NEXTPATH_DB_PASSWORD", p.getProperty("db.password", ""));
    }

    public static ConexaoBanco getInstance() { return INSTANCIA; }

    public Connection getConnection() {
        try {
            return DriverManager.getConnection(url, usuario, senha);
        } catch (SQLException e) {
            throw new DaoException("Não foi possível conectar ao PostgreSQL em " + url, e);
        }
    }

    private static String valor(String variavel, String padrao) {
        String env = System.getenv(variavel);
        return env != null && !env.isBlank() ? env : padrao;
    }
}
