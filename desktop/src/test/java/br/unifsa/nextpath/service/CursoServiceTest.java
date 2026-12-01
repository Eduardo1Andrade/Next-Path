package br.unifsa.nextpath.service;

import br.unifsa.nextpath.dao.CaminhoDao;
import br.unifsa.nextpath.dao.CursoDao;
import br.unifsa.nextpath.exception.ValidacaoException;
import br.unifsa.nextpath.model.Area;
import br.unifsa.nextpath.model.Caminho;
import br.unifsa.nextpath.model.Curso;
import br.unifsa.nextpath.service.strategy.OrdenacaoStrategy;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

/** Prova que o núcleo (service) roda sem banco e sem JavaFX, usando DAOs em memória. */
class CursoServiceTest {

    static class CursoDaoMemoria implements CursoDao {
        final List<Curso> dados = new ArrayList<>();
        public Curso inserir(Curso c) { c.setId(dados.size() + 1); dados.add(c); return c; }
        public void atualizar(Curso c) { }
        public void excluir(int id) { dados.removeIf(c -> c.getId() == id); }
        public Optional<Curso> buscarPorId(int id) { return dados.stream().filter(c -> c.getId() == id).findFirst(); }
        public List<Curso> listarTodos() { return dados; }
    }

    static class CaminhoDaoMemoria implements CaminhoDao {
        int total;
        public Caminho inserir(Caminho c) { return c; }
        public void atualizar(Caminho c) { }
        public void excluir(int id) { }
        public Optional<Caminho> buscarPorId(int id) { return Optional.empty(); }
        public List<Caminho> listarTodos() { return List.of(); }
        public List<Caminho> listarPorCurso(int cursoId) { return List.of(); }
        public int contarPorCurso(int cursoId) { return total; }
    }

    private final CursoDaoMemoria cursos = new CursoDaoMemoria();
    private final CaminhoDaoMemoria caminhos = new CaminhoDaoMemoria();
    private final CursoService service = new CursoService(cursos, caminhos);
    private final Area area = new Area(1, "Tecnologia");

    private Curso curso(String nome, int carga) {
        return new Curso(null, nome, "resumo", "", carga, area);
    }

    @Test
    void rejeitaCursoSemNome() {
        assertThrows(ValidacaoException.class, () -> service.salvar(curso(" ", 100)));
    }

    @Test
    void rejeitaCargaHorariaInvalida() {
        assertThrows(ValidacaoException.class, () -> service.salvar(curso("X", 0)));
    }

    @Test
    void insereCursoValido() throws ValidacaoException {
        assertNotNull(service.salvar(curso("Design", 2800)).getId());
    }

    @Test
    void publicavelExigeQuatroCaminhos() {
        caminhos.total = 3;
        assertFalse(service.publicavel(1));
        caminhos.total = 4;
        assertTrue(service.publicavel(1));
    }

    @Test
    void estrategiasOrdenamDiferente() throws ValidacaoException {
        service.salvar(curso("Beta", 3000));
        service.salvar(curso("Alfa", 2000));
        assertEquals("Alfa", service.listar(OrdenacaoStrategy.POR_NOME).get(0).getNome());
        assertEquals("Beta", service.listar(OrdenacaoStrategy.POR_CARGA_HORARIA).get(0).getNome());
    }

    @Test
    void agrupaPorArea() throws ValidacaoException {
        service.salvar(curso("Beta", 3000));
        assertEquals(1, service.agruparPorArea().get("Tecnologia").size());
    }
}
