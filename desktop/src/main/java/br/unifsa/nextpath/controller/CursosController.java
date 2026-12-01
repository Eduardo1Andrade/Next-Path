package br.unifsa.nextpath.controller;

import br.unifsa.nextpath.config.AppContext;
import br.unifsa.nextpath.exception.DaoException;
import br.unifsa.nextpath.exception.ValidacaoException;
import br.unifsa.nextpath.model.Area;
import br.unifsa.nextpath.model.Curso;
import br.unifsa.nextpath.service.CursoService;
import br.unifsa.nextpath.service.strategy.OrdenacaoStrategy;
import javafx.beans.property.SimpleStringProperty;
import javafx.collections.FXCollections;
import javafx.fxml.FXML;
import javafx.scene.control.ComboBox;
import javafx.scene.control.Label;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;

/** Tela de cursos: CRUD completo. Só chama services; não conhece SQL. */
public class CursosController {
    private final CursoService service = AppContext.get().cursos();

    @FXML private TableView<Curso> tabela;
    @FXML private TableColumn<Curso, String> colNome;
    @FXML private TableColumn<Curso, String> colArea;
    @FXML private TableColumn<Curso, String> colCarga;
    @FXML private TableColumn<Curso, String> colStatus;
    @FXML private TextField campoNome;
    @FXML private TextField campoCarga;
    @FXML private TextArea campoResumo;
    @FXML private TextArea campoDescricao;
    @FXML private ComboBox<Area> comboArea;
    @FXML private ComboBox<OrdenacaoStrategy> comboOrdem;
    @FXML private Label mensagem;

    private Curso selecionado = new Curso();

    @FXML
    private void initialize() {
        colNome.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getNome()));
        colArea.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getArea().getNome()));
        colCarga.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getCargaHoraria() + " h"));
        colStatus.setCellValueFactory(c -> new SimpleStringProperty(
                service.publicavel(c.getValue().getId()) ? "Publicável" : "Rascunho (< " + CursoService.MINIMO_CAMINHOS + " caminhos)"));

        comboOrdem.setItems(FXCollections.observableArrayList(OrdenacaoStrategy.POR_NOME, OrdenacaoStrategy.POR_CARGA_HORARIA));
        comboOrdem.getSelectionModel().selectFirst();
        comboOrdem.setOnAction(e -> recarregar());
        tabela.getSelectionModel().selectedItemProperty().addListener((obs, antigo, novo) -> { if (novo != null) preencher(novo); });

        try {
            comboArea.setItems(FXCollections.observableArrayList(AppContext.get().areas().listar()));
            recarregar();
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    @FXML
    private void novo() {
        tabela.getSelectionModel().clearSelection();
        preencher(new Curso());
        mensagem.setText("");
    }

    @FXML
    private void salvar() {
        try {
            selecionado.setNome(campoNome.getText());
            selecionado.setResumo(campoResumo.getText());
            selecionado.setDescricaoTexto(campoDescricao.getText());
            selecionado.setArea(comboArea.getValue());
            selecionado.setCargaHoraria(lerInteiro(campoCarga.getText()));
            service.salvar(selecionado);
            mensagem.setText("Curso salvo.");
            recarregar();
            novo();
        } catch (ValidacaoException | DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    @FXML
    private void excluir() {
        if (selecionado.isNova()) {
            Dialogos.erro("Selecione um curso na tabela para excluir.");
            return;
        }
        if (!Dialogos.confirmar("Excluir \"" + selecionado.getNome() + "\" e todos os seus caminhos?")) return;
        try {
            service.excluir(selecionado.getId());
            mensagem.setText("Curso excluído.");
            recarregar();
            novo();
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    private void recarregar() {
        try {
            tabela.setItems(FXCollections.observableArrayList(service.listar(comboOrdem.getValue())));
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    private void preencher(Curso c) {
        selecionado = c;
        campoNome.setText(c.getNome());
        campoResumo.setText(c.getResumo());
        campoDescricao.setText(c.getDescricaoTexto());
        campoCarga.setText(c.getCargaHoraria() > 0 ? String.valueOf(c.getCargaHoraria()) : "");
        comboArea.setValue(c.getArea());
    }

    private static int lerInteiro(String texto) throws ValidacaoException {
        try {
            return Integer.parseInt(texto.trim());
        } catch (NumberFormatException e) {
            throw new ValidacaoException("Carga horária deve ser um número inteiro.");
        }
    }
}
