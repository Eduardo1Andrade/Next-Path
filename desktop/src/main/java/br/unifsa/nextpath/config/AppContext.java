package br.unifsa.nextpath.config;

import br.unifsa.nextpath.dao.DaoFactory;
import br.unifsa.nextpath.service.AreaService;
import br.unifsa.nextpath.service.CaminhoService;
import br.unifsa.nextpath.service.CursoService;
import br.unifsa.nextpath.service.RelatorioService;

/** Monta os serviços uma única vez (DaoFactory -> DAOs -> services) e os entrega aos controllers. */
public final class AppContext {
    private static final AppContext INSTANCIA = new AppContext();

    private final AreaService areaService;
    private final CursoService cursoService;
    private final CaminhoService caminhoService;
    private final RelatorioService relatorioService;

    private AppContext() {
        DaoFactory f = new DaoFactory();
        areaService = new AreaService(f.areaDao());
        cursoService = new CursoService(f.cursoDao(), f.caminhoDao());
        caminhoService = new CaminhoService(f.caminhoDao());
        relatorioService = new RelatorioService(f.relatorioDao());
    }

    public static AppContext get() { return INSTANCIA; }

    public AreaService areas() { return areaService; }
    public CursoService cursos() { return cursoService; }
    public CaminhoService caminhos() { return caminhoService; }
    public RelatorioService relatorios() { return relatorioService; }
}
