package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Entidade;

import java.util.List;
import java.util.Optional;

/** Contrato genérico de persistência (padrão DAO). Não conhece JDBC nem JavaFX. */
public interface Dao<T extends Entidade> {
    T inserir(T entidade);
    void atualizar(T entidade);
    void excluir(int id);
    Optional<T> buscarPorId(int id);
    List<T> listarTodos();
}
