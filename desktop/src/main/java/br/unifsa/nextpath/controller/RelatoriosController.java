package br.unifsa.nextpath.controller;

import br.unifsa.nextpath.config.AppContext;
import br.unifsa.nextpath.exception.DaoException;
import br.unifsa.nextpath.model.AreaResumo;
import br.unifsa.nextpath.model.CursoResumo;
import br.unifsa.nextpath.service.RelatorioService;
import javafx.beans.property.SimpleStringProperty;
import javafx.collections.FXCollections;
import javafx.fxml.FXML;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;

/** Painel com as consultas agregadas (JOIN / GROUP BY / COUNT / SUM). */
public class RelatoriosController {
    private final RelatorioService service = AppContext.get().relatorios();

    @FXML private TableView<CursoResumo> tabelaCursos;
    @FXML private TableColumn<CursoResumo, String> rcCurso;
    @FXML private TableColumn<CursoResumo, String> rcArea;
    @FXML private TableColumn<CursoResumo, String> rcTotal;
    @FXML private TableView<AreaResumo> tabelaAreas;
    @FXML private TableColumn<AreaResumo, String> raArea;
    @FXML private TableColumn<AreaResumo, String> raCursos;
    @FXML private TableColumn<AreaResumo, String> raSoma;
    @FXML private TableView<CursoResumo> tabelaIncompletos;
    @FXML private TableColumn<CursoResumo, String> riCurso;
    @FXML private TableColumn<CursoResumo, String> riTotal;

    @FXML
    private void initialize() {
        rcCurso.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().curso()));
        rcArea.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().area()));
        rcTotal.setCellValueFactory(c -> new SimpleStringProperty(String.valueOf(c.getValue().totalCaminhos())));
        raArea.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().area()));
        raCursos.setCellValueFactory(c -> new SimpleStringProperty(String.valueOf(c.getValue().totalCursos())));
        raSoma.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().somaCargaHoraria() + " h"));
        riCurso.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().curso()));
        riTotal.setCellValueFactory(c -> new SimpleStringProperty(String.valueOf(c.getValue().totalCaminhos())));
        atualizar();
    }

    @FXML
    private void atualizar() {
        try {
            tabelaCursos.setItems(FXCollections.observableArrayList(service.cursosComTotalDeCaminhos()));
            tabelaAreas.setItems(FXCollections.observableArrayList(service.totaisPorArea()));
            tabelaIncompletos.setItems(FXCollections.observableArrayList(service.cursosNaoPublicaveis()));
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }
}
