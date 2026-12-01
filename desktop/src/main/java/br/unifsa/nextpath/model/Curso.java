package br.unifsa.nextpath.model;

public class Curso extends Entidade {
    private String nome;
    private String resumo;
    private String descricao;
    private int cargaHoraria;
    private Area area;

    public Curso() { }

    /** Sobrecarga: construtor curto para cadastros rápidos e testes. */
    public Curso(String nome, Area area) {
        this(null, nome, "", "", 0, area);
    }

    public Curso(Integer id, String nome, String resumo, String descricao, int cargaHoraria, Area area) {
        super(id);
        this.nome = nome;
        this.resumo = resumo;
        this.descricao = descricao;
        this.cargaHoraria = cargaHoraria;
        this.area = area;
    }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getResumo() { return resumo; }
    public void setResumo(String resumo) { this.resumo = resumo; }
    public String getDescricaoTexto() { return descricao; }
    public void setDescricaoTexto(String descricao) { this.descricao = descricao; }
    public int getCargaHoraria() { return cargaHoraria; }
    public void setCargaHoraria(int cargaHoraria) { this.cargaHoraria = cargaHoraria; }
    public Area getArea() { return area; }
    public void setArea(Area area) { this.area = area; }

    @Override
    public String descricao() { return nome; }
}
