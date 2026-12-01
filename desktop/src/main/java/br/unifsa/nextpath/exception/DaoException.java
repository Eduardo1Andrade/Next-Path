package br.unifsa.nextpath.exception;

/** Falha de acesso ao banco (não verificada: a interface decide como avisar a pessoa). */
public class DaoException extends RuntimeException {
    public DaoException(String mensagem, Throwable causa) {
        super(mensagem, causa);
    }
}
