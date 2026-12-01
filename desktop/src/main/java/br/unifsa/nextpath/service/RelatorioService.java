package br.unifsa.nextpath.service;

import br.unifsa.nextpath.dao.RelatorioDao;
import br.unifsa.nextpath.model.AreaResumo;
import br.unifsa.nextpath.model.CursoResumo;

import java.util.List;

public class RelatorioService {
    private final RelatorioDao dao;

    public RelatorioService(RelatorioDao dao) { this.dao = dao; }

    public List<CursoResumo> cursosComTotalDeCaminhos() { return dao.cursosComTotalDeCaminhos(); }

    public List<AreaResumo> totaisPorArea() { return dao.totaisPorArea(); }

    public List<CursoResumo> cursosNaoPublicaveis() { return dao.cursosIncompletos(CursoService.MINIMO_CAMINHOS); }
}
