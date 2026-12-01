package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.Caminho;

import java.util.List;

public interface CaminhoDao extends Dao<Caminho> {
    List<Caminho> listarPorCurso(int cursoId);

    int contarPorCurso(int cursoId);
}
