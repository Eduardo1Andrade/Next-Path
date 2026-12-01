package br.unifsa.nextpath.exception;

/** Dado inválido informado pela pessoa usuária (verificada: a tela é obrigada a tratar). */
public class ValidacaoException extends Exception {
    public ValidacaoException(String mensagem) {
        super(mensagem);
    }
}
