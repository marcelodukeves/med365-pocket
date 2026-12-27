-- Med365 Pocket - script de criacao do banco (PostgreSQL)
-- Executar no banco med365_pocket (pgAdmin: Query Tool).

CREATE TABLE IF NOT EXISTS especialidades (
    id         SERIAL PRIMARY KEY,
    nome       VARCHAR(100) NOT NULL,
    descricao  VARCHAR(255),
    criado_em  TIMESTAMP NOT NULL DEFAULT now(),
    CONSTRAINT uq_especialidades_nome UNIQUE (nome)
);

CREATE TABLE IF NOT EXISTS medicos (
    id                SERIAL PRIMARY KEY,
    nome              VARCHAR(150) NOT NULL,
    crm               VARCHAR(20)  NOT NULL,
    email             VARCHAR(150) NOT NULL,
    especialidade_id  INTEGER      NOT NULL,
    criado_em         TIMESTAMP    NOT NULL DEFAULT now(),
    CONSTRAINT uq_medicos_crm UNIQUE (crm),
    CONSTRAINT fk_medicos_especialidade
        FOREIGN KEY (especialidade_id) REFERENCES especialidades (id)
        ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_medicos_especialidade ON medicos (especialidade_id);
