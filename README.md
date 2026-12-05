# NextPath — III InterConnect Evolution (MVP técnico)

Este repositório tem duas entregas:

- **`desktop/`** — MVP técnico da disciplina: Java 21 + Maven + JavaFX (FXML) + PostgreSQL via JDBC, arquitetura MVC + DAO.
- **raiz (`src/`)** — protótipo web navegável usado no pitch (React + Vite), com dados fictícios. Veja a seção [Protótipo web](#protótipo-web-demo-do-pitch).

## 1. Integrantes

| Nome | GitHub |
|------|--------|
| carlos eduardo de araujo rocha | carjkls|
| Eduardo lima Andrade |
| Igor Paz de Melo Ferreira |


> Cada integrante deve commitar a sua parte (critério de participação).

## 2. O sistema (desktop)

Aplicação desktop de **administração do catálogo da NextPath**: cadastra **áreas**, **cursos** e **caminhos profissionais**.

- CRUD completo de **Curso** e **Caminho** (relacionamento 1:N), com validações.
- Regra RG002: curso só é "Publicável" com **pelo menos 4 caminhos**; a lista de cursos mostra a situação.
- Lista de cursos com ordenação trocável (nome ou carga horária).
- Aba de **Relatórios** com consultas agregadas (JOIN, GROUP BY, COUNT, SUM).

## 3. Modelo Entidade-Relacionamento

**Conceitual**

```mermaid
erDiagram
    AREA ||--o{ CURSO : "agrupa"
    CURSO ||--|{ CAMINHO : "possui (mín. 4 para publicar)"
    AREA { string nome }
    CURSO { string nome string resumo string descricao int cargaHoraria }
    CAMINHO { string nome string descricao string rotina }
```

**Lógico** (script completo em [`desktop/database/schema.sql`](desktop/database/schema.sql))

```mermaid
erDiagram
    area ||--o{ curso : "area_id (FK)"
    curso ||--o{ caminho : "curso_id (FK, ON DELETE CASCADE)"
    area { int id PK "identity" varchar nome UK }
    curso { int id PK varchar nome UK varchar resumo text descricao int carga_horaria "CHECK > 0" int area_id FK }
    caminho { int id PK int curso_id FK varchar nome text descricao text rotina }
```

Consultas complexas: [`desktop/database/consultas.sql`](desktop/database/consultas.sql).

## 4. UML

**Casos de uso**

```mermaid
flowchart LR
    adm([Administrador do catálogo])
    adm --> UC1(Gerenciar cursos)
    adm --> UC2(Gerenciar caminhos)
    adm --> UC3(Consultar relatórios)
    UC1 -. include .-> V1(Validar dados)
    UC2 -. include .-> V1
    UC1 -. extend .-> UC4(Ordenar lista de cursos)
    UC2 -. extend .-> UC5(Filtrar por curso)
```

**Classes**

```mermaid
classDiagram
    class Entidade { <<abstract>> -Integer id +descricao()* String }
    Entidade <|-- Area
    Entidade <|-- Curso
    Entidade <|-- Caminho
    Curso "*" --> "1" Area
    Caminho "*" --> "1" Curso
    class Dao~T~ { <<interface>> +inserir(T) +atualizar(T) +excluir(int) +buscarPorId(int) +listarTodos() }
    Dao <|-- CursoDao
    Dao <|-- CaminhoDao
    Dao <|-- AreaDao
    JdbcDao <|-- JdbcCursoDao
    JdbcDao <|-- JdbcCaminhoDao
    CursoDao <|.. JdbcCursoDao
    CaminhoDao <|.. JdbcCaminhoDao
    class CursoService { +salvar(Curso) +publicavel(int) +listar(OrdenacaoStrategy) }
    CursoService --> CursoDao
    CursoService --> CaminhoDao
    CursosController --> CursoService
    CaminhosController --> CaminhoService
    class OrdenacaoStrategy { <<interface>> +comparador() }
```

## 5. Diagrama de componentes

```mermaid
flowchart LR
    subgraph View
        FXML[FXML + AtlantaFX]
    end
    subgraph Controller
        C[Cursos / Caminhos / Relatórios Controller]
    end
    subgraph Núcleo["Núcleo (sem JavaFX)"]
        S[service]
        M[model]
        D[dao]
        CFG[config: ConexaoBanco, AppContext]
    end
    DB[(PostgreSQL)]
    FXML --> C --> S --> D --> DB
    S --> M
    D --> M
    D --> CFG
```

Estrutura de pacotes (`desktop/src/main/java/br/unifsa/nextpath`): `model`, `dao`, `service` (+ `service.strategy`), `controller`, `view`, `config`, `exception`. **Nenhuma classe de `model`, `dao`, `service`, `config` ou `exception` importa JavaFX** (o teste `CursoServiceTest` roda o núcleo sem banco e sem interface).

## 6. Protótipo Figma e heurísticas de Nielsen

- **Link do Figma:** _colar aqui o link do protótipo_ (telas de referência: início, buscar, Minha Jornada, NextAI, configurações).
- **Resumo da avaliação:** _preencher com o resultado real da avaliação feita pelo grupo_. Pontos a verificar no protótipo: visibilidade do status (mensagens de salvo/erro), prevenção de erros (confirmação antes de excluir), reconhecimento em vez de memorização (listas e combos), consistência (mesmo padrão Novo/Salvar/Excluir nas telas) e mensagens de erro claras (SQLSTATE traduzido em `JdbcSupport`).

## 7. Padrões de projeto (justificativa)

| Padrão | Onde | Por quê |
|--------|------|---------|
| **DAO** (obrigatório) | `dao/` (`Dao<T>`, `Jdbc*Dao`) | Isola o SQL; service e controller dependem só de interfaces. |
| **Singleton** | `config/ConexaoBanco`, `config/AppContext` | Uma única configuração de banco e uma única composição de serviços. |
| **Factory** | `dao/DaoFactory` | Único ponto que conhece as implementações JDBC; testes usam DAOs em memória. |
| **Strategy** | `service/strategy/OrdenacaoStrategy` | Critério de ordenação dos cursos trocável sem `if` espalhado. |

Pilares de POO usados: classes/objetos/encapsulamento (`model`), construtores e **sobrecarga** (`Curso`), **herança** (`Entidade`→`Area`/`Curso`/`Caminho`; `JdbcSupport`→`JdbcDao`), **sobrescrita** (`toString`, `descricao`), **classe abstrata** (`Entidade`, `JdbcDao`), **interfaces** (`Dao<T>`, `OrdenacaoStrategy`), **generics** (`Dao<T>`), **coleções** (`List`, `Map`/`TreeMap`, `Optional`), **exceções** próprias (`ValidacaoException` verificada, `DaoException` não verificada).

## 8. Checklist de inspeção de qualidade

- [x] Java + Maven; JavaFX com telas em FXML; tema AtlantaFX
- [x] PostgreSQL via JDBC, SQL escrito à mão, sem ORM, sempre parametrizado (`PreparedStatement`)
- [x] CRUD completo de Curso e Caminho com relacionamento
- [x] MVC + DAO; núcleo sem imports de JavaFX
- [x] Script de criação com PK/FK e consultas com INNER JOIN, GROUP BY, COUNT, SUM
- [x] Mínimo de 2 padrões adicionais justificados
- [x] Teste unitário do núcleo (6 casos)
- [ ] Teste manual contra o PostgreSQL real (executar antes da entrega)
- [ ] Figma + avaliação de Nielsen anexados
- [ ] Commits de todos os integrantes

## 9. Como rodar (desktop)

Requisitos: **JDK 21+** (testado com 25), Maven 3.9+, PostgreSQL 14+.

```bash
cd desktop
createdb nextpath                         # ou: docker compose up -d
psql -d nextpath -f database/schema.sql -f database/seed.sql
mvn test                                  # testes do núcleo
mvn javafx:run                            # abre a aplicação
```

Configuração do banco em `desktop/src/main/resources/db.properties` (padrão `localhost:5432/nextpath`, usuário `postgres`) ou pelas variáveis `NEXTPATH_DB_URL`, `NEXTPATH_DB_USER`, `NEXTPATH_DB_PASSWORD`. Altere a senha padrão do arquivo para o seu ambiente.

## 10. Plano de escalabilidade e contingência (picos de demanda)

Hoje o desktop fala direto com o banco. Para picos (ex.: o catálogo exposto na web durante o pitch ou matrículas):

1. **Leitura é a maior parte do tráfego**: servir o catálogo por uma API somente-leitura atrás de **cache** (CDN para o site estático; cache em memória/Redis para consultas de curso e caminho, com invalidação ao editar).
2. **Banco**: pool de conexões (HikariCP/PgBouncer) no lugar de uma conexão por consulta; **réplicas de leitura** para relatórios; índices já criados em `curso.area_id` e `caminho.curso_id`.
3. **Aplicação sem estado** atrás de um balanceador, com **autoscaling** por CPU/latência.
4. **Degradação controlada**: se o banco ficar indisponível, o site continua servindo o último catálogo em cache/estático e a escrita (admin) é pausada com aviso.
5. **Contingência**: backups diários + WAL (restauração pontual), monitoramento e alertas (latência, erros, conexões), *rate limiting* nas rotas de escrita e rollback de versão pelo hospedeiro.
6. **Teste de carga** antes de eventos (k6/JMeter) para definir limites reais; nenhuma meta de capacidade foi medida ainda.

---

# Protótipo web (demo do pitch)

Protótipo web navegável (React + TypeScript + Vite). Tudo é demonstração: conteúdo fictício, perfis simulados, dados salvos apenas no `localStorage` do navegador.

## Como executar

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # build de produção (pasta dist/)
npm run preview    # serve o build
```

Antes de apresentar, clique em **Restaurar demonstração** (barra azul no topo) para voltar aos dados iniciais.

## Roteiro de apresentação (2–3 min)

1. **Início**: frase de valor e CTA "Começar a explorar".
2. **Teste de interesses** (4 perguntas, dá para pular) ou **Explorar** por área, interesse ou busca (ex.: "UX").
3. Abra um curso (ex.: Engenharia de Software): rotina universitária ilustrativa e 4 caminhos. Abra um caminho para ver rotina, ambientes, tarefas e habilidades.
4. Clique em **Salvar** como Visitante → convite para o modo Usuário → entre, salve e abra **Jornada**.
5. Como **Usuário**, envie um depoimento de exemplo num curso. Ele não aparece publicamente (fica pendente).
6. Troque para **Moderador**, abra **Moderação** e aprove. Volte ao curso: o depoimento agora aparece.
7. Fechamento: o protótipo valida descoberta e clareza de próximos passos; backend, autenticação real e IA são etapas futuras.

Perfis (seletor no canto superior direito): Visitante, Usuário, Moderador, Administrador (este também vê **Catálogo**, com edição leve de cursos e caminhos).

## O que foi implementado

- Home responsiva, busca textual + filtros (área, interesse, ordenação), detalhe de curso (5 cursos, 4 caminhos cada, 20 no total), detalhe de caminho.
- Rotina universitária ilustrativa (matérias por semestre, projetos, provas, estágio, carga horária) para Engenharia de Software, Direito e Psicologia.
- Teste de interesses com regras locais e explicação em cada sugestão ("aparece porque você marcou…").
- Minha Jornada: salvos, próximos passos, histórico demonstrativo (com ação de limpar).
- Depoimentos fictícios com moderação (pendente → aprovado/rejeitado); só os aprovados são públicos. Honeypot antispam no formulário.
- Perfis simulados com aviso permanente; restrições só visuais.
- Dados tipados em `src/data`, acesso centralizado em `src/store.tsx` (trocar por backend significa reescrever só esse arquivo).

## Fora do escopo (não implementado)

Autenticação/autorização reais, banco de dados, IA (NextAI), pagamentos, notificações, analytics, importação de catálogo, app nativo, funcionamento offline, tela de Configurações e preferências de perfil.

## Critérios de teste com usuários (planejados, não medidos)

Com 3–5 jovens de 16–25 anos, sem ajuda: (1) achar um curso por interesse, (2) explicar um caminho profissional, (3) salvar algo. Promissor se ≥ 4 de 5 concluírem as três tarefas e disserem com as próprias palavras qual o próximo passo. A meta de carregamento (≤ 2 s em 4G) ainda não foi medida.

## Observações

- Informações sobre cursos, rotinas e mercado são ilustrativas e não foram verificadas com instituições.
- As sugestões são inspiração para explorar, não diagnóstico nem garantia de carreira.
