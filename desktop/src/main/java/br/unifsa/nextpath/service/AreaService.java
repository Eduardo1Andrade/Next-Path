package br.unifsa.nextpath.service;

import br.unifsa.nextpath.dao.AreaDao;
import br.unifsa.nextpath.model.Area;

import java.util.List;

public class AreaService {
    private final AreaDao areaDao;

    public AreaService(AreaDao areaDao) { this.areaDao = areaDao; }

    public List<Area> listar() { return areaDao.listarTodos(); }
}
