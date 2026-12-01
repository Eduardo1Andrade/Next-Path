package br.unifsa.nextpath.controller;

import javafx.scene.control.Alert;
import javafx.scene.control.ButtonType;

/** Alertas padronizados das telas. */
final class Dialogos {
    private Dialogos() { }

    static void erro(String mensagem) {
        new Alert(Alert.AlertType.ERROR, mensagem, ButtonType.OK).showAndWait();
    }

    static boolean confirmar(String mensagem) {
        return new Alert(Alert.AlertType.CONFIRMATION, mensagem, ButtonType.YES, ButtonType.NO)
                .showAndWait().filter(b -> b == ButtonType.YES).isPresent();
    }
}
