package br.unifsa.nextpath.service.strategy;

import br.unifsa.nextpath.model.Curso;

import java.util.Comparator;

/** Padrão Strategy: critério de ordenação da lista de cursos, trocável em tempo de execução. */
public interface OrdenacaoStrategy {
    String rotulo();

    Comparator<Curso> comparador();

    OrdenacaoStrategy POR_NOME = new OrdenacaoStrategy() {
        @Override public String rotulo() { return "Nome (A–Z)"; }
        @Override public Comparator<Curso> comparador() { return Comparator.comparing(Curso::getNome, String.CASE_INSENSITIVE_ORDER); }
        @Override public String toString() { return rotulo(); }
    };

    OrdenacaoStrategy POR_CARGA_HORARIA = new OrdenacaoStrategy() {
        @Override public String rotulo() { return "Carga horária (maior primeiro)"; }
        @Override public Comparator<Curso> comparador() { return Comparator.comparingInt(Curso::getCargaHoraria).reversed(); }
        @Override public String toString() { return rotulo(); }
    };
}
