package br.unifsa.nextpath.model;

public class Caminho extends Entidade {
    private String nome;
    private String descricao;
    private String rotina;
    private Curso curso;

    public Caminho() { }

    public Caminho(Integer id, String nome, String descricao, String rotina, Curso curso) {
        super(id);
        this.nome = nome;
        this.descricao = descricao;
        this.rotina = rotina;
        this.curso = curso;
    }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getDescricaoTexto() { return descricao; }
    public void setDescricaoTexto(String descricao) { this.descricao = descricao; }
    public String getRotina() { return rotina; }
    public void setRotina(String rotina) { this.rotina = rotina; }
    public Curso getCurso() { return curso; }
    public void setCurso(Curso curso) { this.curso = curso; }

    @Override
    public String descricao() { return nome; }
}
