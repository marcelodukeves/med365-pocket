# Diagrama ER - Med365 Pocket

Relacionamento entre Especialidade e Medico. O GitHub desenha o diagrama automaticamente (Mermaid).

```mermaid
erDiagram
    ESPECIALIDADE ||--o{ MEDICO : possui

    ESPECIALIDADE {
        int id PK
        varchar nome UK
        varchar descricao
        timestamp criado_em
    }

    MEDICO {
        int id PK
        varchar nome
        varchar crm UK
        varchar email
        int especialidade_id FK
        timestamp criado_em
    }
```

## Como ler

- **PK**: chave primaria. **UK**: valor unico. **FK**: chave estrangeira.
- `||--o{` significa 1 para N: uma especialidade possui zero ou muitos medicos.
- Cada medico pertence a exatamente uma especialidade (`especialidade_id`).
