package br.unifsa.nextpath.service;

import br.unifsa.nextpath.dao.CaminhoDao;
import br.unifsa.nextpath.exception.ValidacaoException;
import br.unifsa.nextpath.model.Caminho;

import java.util.List;

public class CaminhoService {
    private final CaminhoDao caminhoDao;

    public CaminhoService(CaminhoDao caminhoDao) { this.caminhoDao = caminhoDao; }

    public List<Caminho> listar() { return caminhoDao.listarTodos(); }

    public List<Caminho> listarPorCurso(int cursoId) { return caminhoDao.listarPorCurso(cursoId); }

    public int contarPorCurso(int cursoId) { return caminhoDao.contarPorCurso(cursoId); }

    public Caminho salvar(Caminho c) throws ValidacaoException {
        if (c.getCurso() == null) throw new ValidacaoException("Escolha o curso do caminho.");
        if (c.getNome() == null || c.getNome().isBlank()) throw new ValidacaoException("Informe o nome do caminho.");
        if (c.getDescricaoTexto() == null || c.getDescricaoTexto().isBlank()) throw new ValidacaoException("Informe a descrição do caminho.");
        if (c.isNova()) return caminhoDao.inserir(c);
        caminhoDao.atualizar(c);
        return c;
    }

    public void excluir(int id) { caminhoDao.excluir(id); }
}
