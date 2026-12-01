package br.unifsa.nextpath.model;

public class Area extends Entidade {
    private String nome;

    public Area() { }

    public Area(Integer id, String nome) {
        super(id);
        this.nome = nome;
    }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    @Override
    public String descricao() { return nome; }
}
