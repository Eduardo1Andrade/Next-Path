package br.unifsa.nextpath.model;

/** Linha do relatório de totais por área. */
public record AreaResumo(String area, int totalCursos, long somaCargaHoraria) { }
