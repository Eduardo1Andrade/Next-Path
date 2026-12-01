package br.unifsa.nextpath.service;

import br.unifsa.nextpath.dao.CaminhoDao;
import br.unifsa.nextpath.dao.CursoDao;
import br.unifsa.nextpath.exception.ValidacaoException;
import br.unifsa.nextpath.model.Curso;
import br.unifsa.nextpath.service.strategy.OrdenacaoStrategy;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/** Regras de negócio de Curso. Independente de JavaFX e de JDBC (recebe DAOs por construtor). */
public class CursoService {
    /** RG002: todo curso publicado precisa de pelo menos 4 caminhos. */
    public static final int MINIMO_CAMINHOS = 4;

    private final CursoDao cursoDao;
    private final CaminhoDao caminhoDao;

    public CursoService(CursoDao cursoDao, CaminhoDao caminhoDao) {
        this.cursoDao = cursoDao;
        this.caminhoDao = caminhoDao;
    }

    public List<Curso> listar(OrdenacaoStrategy ordenacao) {
        List<Curso> cursos = new ArrayList<>(cursoDao.listarTodos());
        cursos.sort(ordenacao.comparador());
        return cursos;
    }

    /** Agrupa os cursos por nome da área (Map ordenado, valores em List). */
    public Map<String, List<Curso>> agruparPorArea() {
        Map<String, List<Curso>> mapa = new TreeMap<>();
        for (Curso c : cursoDao.listarTodos()) {
            mapa.computeIfAbsent(c.getArea().getNome(), k -> new ArrayList<>()).add(c);
        }
        return mapa;
    }

    /** Insere se for novo, atualiza caso contrário. */
    public Curso salvar(Curso c) throws ValidacaoException {
        validar(c);
        if (c.isNova()) return cursoDao.inserir(c);
        cursoDao.atualizar(c);
        return c;
    }

    public void excluir(int id) { cursoDao.excluir(id); }

    public boolean publicavel(int cursoId) { return caminhoDao.contarPorCurso(cursoId) >= MINIMO_CAMINHOS; }

    private void validar(Curso c) throws ValidacaoException {
        if (c.getNome() == null || c.getNome().isBlank()) throw new ValidacaoException("Informe o nome do curso.");
        if (c.getResumo() == null || c.getResumo().isBlank()) throw new ValidacaoException("Informe um resumo do curso.");
        if (c.getArea() == null) throw new ValidacaoException("Escolha uma área.");
        if (c.getCargaHoraria() <= 0) throw new ValidacaoException("A carga horária deve ser maior que zero.");
    }
}
