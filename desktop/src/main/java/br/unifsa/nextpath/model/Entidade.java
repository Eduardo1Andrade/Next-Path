package br.unifsa.nextpath.model;

import java.util.Objects;

/** Classe abstrata base: toda entidade persistida tem um id gerado pelo banco. */
public abstract class Entidade {
    private Integer id;

    protected Entidade() { }

    protected Entidade(Integer id) {
        this.id = id;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    /** Texto curto para exibir a entidade em listas. */
    public abstract String descricao();

    public boolean isNova() { return id == null; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Entidade outra = (Entidade) o;
        return id != null && id.equals(outra.id);
    }

    @Override
    public int hashCode() { return Objects.hashCode(id); }

    /** Sobrescrita: ComboBox e logs usam a descrição. */
    @Override
    public String toString() { return descricao(); }
}
