package br.unifsa.nextpath.controller;

import br.unifsa.nextpath.config.AppContext;
import br.unifsa.nextpath.exception.DaoException;
import br.unifsa.nextpath.exception.ValidacaoException;
import br.unifsa.nextpath.model.Caminho;
import br.unifsa.nextpath.model.Curso;
import br.unifsa.nextpath.service.CaminhoService;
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

/** Tela de caminhos profissionais: CRUD completo, sempre ligado a um curso (relacionamento 1:N). */
public class CaminhosController {
    private final CaminhoService service = AppContext.get().caminhos();

    @FXML private TableView<Caminho> tabela;
    @FXML private TableColumn<Caminho, String> colNome;
    @FXML private TableColumn<Caminho, String> colCurso;
    @FXML private TableColumn<Caminho, String> colDescricao;
    @FXML private TextField campoNome;
    @FXML private TextArea campoDescricao;
    @FXML private TextArea campoRotina;
    @FXML private ComboBox<Curso> comboCurso;
    @FXML private ComboBox<Curso> comboFiltro;
    @FXML private Label contagem;
    @FXML private Label mensagem;

    private Caminho selecionado = new Caminho();

    @FXML
    private void initialize() {
        colNome.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getNome()));
        colCurso.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getCurso().getNome()));
        colDescricao.setCellValueFactory(c -> new SimpleStringProperty(c.getValue().getDescricaoTexto()));
        tabela.getSelectionModel().selectedItemProperty().addListener((obs, antigo, novo) -> { if (novo != null) preencher(novo); });
        comboFiltro.setOnAction(e -> recarregar());
        recarregarCursos();
        recarregar();
    }

    /** Chamado também ao voltar para a aba, pois cursos podem ter mudado. */
    @FXML
    private void recarregarCursos() {
        try {
            var cursos = FXCollections.observableArrayList(AppContext.get().cursos().listar(OrdenacaoStrategy.POR_NOME));
            Curso filtro = comboFiltro.getValue();
            comboCurso.setItems(cursos);
            comboFiltro.setItems(cursos);
            comboFiltro.setValue(filtro);
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    @FXML
    private void limparFiltro() {
        comboFiltro.setValue(null);
        recarregar();
    }

    @FXML
    private void novo() {
        tabela.getSelectionModel().clearSelection();
        preencher(new Caminho());
        mensagem.setText("");
    }

    @FXML
    private void salvar() {
        try {
            selecionado.setNome(campoNome.getText());
            selecionado.setDescricaoTexto(campoDescricao.getText());
            selecionado.setRotina(campoRotina.getText());
            selecionado.setCurso(comboCurso.getValue());
            service.salvar(selecionado);
            mensagem.setText("Caminho salvo.");
            recarregar();
            novo();
        } catch (ValidacaoException | DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    @FXML
    private void excluir() {
        if (selecionado.isNova()) {
            Dialogos.erro("Selecione um caminho na tabela para excluir.");
            return;
        }
        if (!Dialogos.confirmar("Excluir o caminho \"" + selecionado.getNome() + "\"?")) return;
        try {
            service.excluir(selecionado.getId());
            mensagem.setText("Caminho excluído.");
            recarregar();
            novo();
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    private void recarregar() {
        try {
            Curso filtro = comboFiltro.getValue();
            tabela.setItems(FXCollections.observableArrayList(
                    filtro == null ? service.listar() : service.listarPorCurso(filtro.getId())));
            contagem.setText(filtro == null ? "" : filtro.getNome() + ": " + service.contarPorCurso(filtro.getId()) + " caminho(s)");
        } catch (DaoException e) {
            Dialogos.erro(e.getMessage());
        }
    }

    private void preencher(Caminho c) {
        selecionado = c;
        campoNome.setText(c.getNome());
        campoDescricao.setText(c.getDescricaoTexto());
        campoRotina.setText(c.getRotina());
        comboCurso.setValue(c.getCurso());
    }
}
