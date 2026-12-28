# Med365 Pocket

API REST simplificada para gestão de **especialidades** e **médicos** de uma clínica.
Projeto do Módulo 2, Atividade 1 (Desenvolvedor Back-end Node).

**Tecnologias:** Node.js, Express, TypeScript, PostgreSQL e TypeORM.

## Estrutura

```
src/
  config/          conexão com o banco (TypeORM)
  entidades/       Especialidade e Medico
  validacoes/      validadores de campos
  servicos/        regras de negócio
  controladores/   camada HTTP
  rotas/           definição das rotas
  middlewares/     tratamento de erros
banco/script.sql   criação das tabelas
docs/diagrama-er.md  diagrama ER
```

## Como executar

**Pré-requisitos:** Node.js 18+ e PostgreSQL 14+.

**1. Instalar as dependências**

```bash
npm install
```

**2. Criar o banco de dados**

No pgAdmin (ou psql), crie o banco `med365_pocket`. Em seguida, no banco `med365_pocket`, execute o conteúdo de `banco/script.sql` para criar as tabelas.

**3. Configurar as variáveis de ambiente**

Copie `.env.example` para `.env` e informe a senha do seu PostgreSQL em `BANCO_SENHA`:

```bash
cp .env.example .env
```

No Windows (PowerShell): `Copy-Item .env.example .env`

**4. Iniciar a API**

```bash
npm run dev
```

A API fica disponível em `http://localhost:3000`. Para uma versão compilada: `npm run build` e `npm start`.

## Endpoints

| Método | Rota | Descrição | Sucesso |
|--------|------|-----------|---------|
| GET | `/saude` | Verifica se a API está no ar | 200 |
| POST | `/especialidades` | Cadastra especialidade | 201 |
| GET | `/especialidades` | Lista especialidades | 200 |
| GET | `/especialidades/:id` | Busca especialidade por id | 200 |
| POST | `/medicos` | Cadastra médico | 201 |
| GET | `/medicos` | Lista médicos | 200 |
| GET | `/medicos?especialidadeId=1` | Lista médicos de uma especialidade | 200 |
| GET | `/medicos/:id` | Busca médico por id | 200 |

**Respostas de erro:** `400` dados inválidos · `404` registro ou rota inexistente · `409` duplicidade (nome da especialidade ou CRM) · `500` erro interno.

## Exemplos

**Cadastrar especialidade**

```http
POST /especialidades
Content-Type: application/json

{ "nome": "Cardiologia", "descricao": "Cuidados com o coração" }
```

**Cadastrar médico** (vinculado à especialidade de id 1)

```http
POST /medicos
Content-Type: application/json

{
  "nome": "Dra. Ana Souza",
  "crm": "123456/SC",
  "email": "ana.souza@med365.com",
  "especialidadeId": 1
}
```

Resposta (201):

```json
{
  "id": 1,
  "nome": "Dra. Ana Souza",
  "crm": "123456/SC",
  "email": "ana.souza@med365.com",
  "especialidadeId": 1,
  "criadoEm": "2026-12-14T00:00:00.000Z",
  "especialidade": { "id": 1, "nome": "Cardiologia", "descricao": "Cuidados com o coração" }
}
```

**Listar médicos de uma especialidade**

```http
GET /medicos?especialidadeId=1
```

**Exemplo de erro** (400):

```json
{
  "mensagem": "Dados inválidos.",
  "detalhes": ["O campo 'nome' é obrigatório."]
}
```

## Regras de validação

- **Especialidade:** `nome` obrigatório (até 100 caracteres, único); `descricao` opcional (até 255).
- **Médico:** `nome`, `crm`, `email` e `especialidadeId` obrigatórios; CRM no formato `123456/SC` e único; e-mail válido; a especialidade precisa existir.

## Modelagem

O diagrama ER está em [`docs/diagrama-er.md`](docs/diagrama-er.md). Uma **Especialidade** possui vários **Médicos**, e cada **Médico** pertence a uma única **Especialidade**.