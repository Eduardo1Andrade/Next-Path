package br.unifsa.nextpath.dao;

import br.unifsa.nextpath.model.AreaResumo;
import br.unifsa.nextpath.model.CursoResumo;

import java.util.List;

/** Consultas agregadas (JOIN, GROUP BY, COUNT, SUM). SQL em database/consultas.sql. */
public interface RelatorioDao {
    List<CursoResumo> cursosComTotalDeCaminhos();

    List<AreaResumo> totaisPorArea();

    List<CursoResumo> cursosIncompletos(int minimoCaminhos);
}
