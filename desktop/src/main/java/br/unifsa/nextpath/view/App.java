package br.unifsa.nextpath.view;

import atlantafx.base.theme.PrimerLight;
import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Scene;
import javafx.stage.Stage;

/** Ponto de entrada JavaFX: aplica o tema AtlantaFX e carrega o FXML principal. */
public class App extends Application {
    @Override
    public void start(Stage stage) throws Exception {
        Application.setUserAgentStylesheet(new PrimerLight().getUserAgentStylesheet());
        Scene scene = new Scene(new FXMLLoader(App.class.getResource("/view/main.fxml")).load(), 1100, 720);
        stage.setTitle("NextPath — administração de cursos e caminhos");
        stage.setScene(scene);
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
