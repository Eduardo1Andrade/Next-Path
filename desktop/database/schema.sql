-- NextPath Desktop — criação do banco (PostgreSQL 14+)
-- Uso: createdb nextpath && psql -d nextpath -f database/schema.sql -f database/seed.sql

DROP TABLE IF EXISTS caminho;
DROP TABLE IF EXISTS curso;
DROP TABLE IF EXISTS area;

CREATE TABLE area (
    id   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(80) NOT NULL UNIQUE
);

-- 1 área : N cursos
CREATE TABLE curso (
    id            INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(120) NOT NULL UNIQUE,
    resumo        VARCHAR(300) NOT NULL,
    descricao     TEXT,
    carga_horaria INT NOT NULL CHECK (carga_horaria > 0),
    area_id       INT NOT NULL REFERENCES area (id) ON DELETE RESTRICT
);

-- 1 curso : N caminhos (regra RG002: curso publicável precisa de >= 4)
CREATE TABLE caminho (
    id        INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    curso_id  INT NOT NULL REFERENCES curso (id) ON DELETE CASCADE,
    nome      VARCHAR(120) NOT NULL,
    descricao TEXT NOT NULL,
    rotina    TEXT,
    UNIQUE (curso_id, nome)
);

CREATE INDEX idx_curso_area ON curso (area_id);
CREATE INDEX idx_caminho_curso ON caminho (curso_id);
