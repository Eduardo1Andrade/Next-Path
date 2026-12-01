package br.unifsa.nextpath.dao;

/**
 * Padrão Factory: único lugar que conhece as implementações JDBC.
 * Trocar o banco (ou usar DAOs em memória nos testes) não exige mexer em service/controller.
 */
public class DaoFactory {
    public AreaDao areaDao() { return new JdbcAreaDao(); }
    public CursoDao cursoDao() { return new JdbcCursoDao(); }
    public CaminhoDao caminhoDao() { return new JdbcCaminhoDao(); }
    public RelatorioDao relatorioDao() { return new JdbcRelatorioDao(); }
}
