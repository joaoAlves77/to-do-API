# to-do-API

https://github.com/user-attachments/assets/54d35dc6-59cf-4630-b073-d9d233376596

API REST de tarefas (to-do) construída com Node.js, TypeScript, Express e Sequelize sobre PostgreSQL. Expõe endpoints para listar, criar, atualizar e remover tarefas.

## Tecnologias

- Node.js + TypeScript
- Express (com Helmet e CORS)
- Sequelize + PostgreSQL

## Estrutura

```
src/
├── server.ts                       # configuração do Express e inicialização do servidor
├── routes/api.ts                   # definição das rotas
├── controllers/todo-controller.ts  # lógica dos endpoints (all, add, update, remove)
├── models/todo.ts                  # modelo Sequelize da tabela todos
└── instances/pg.ts                 # conexão com o PostgreSQL e função initDatabase
```

## Requisitos

- Node.js (LTS recomendado)
- PostgreSQL rodando, com um banco criado

## Configuração

1. Clone e instale as dependências:

```bash
git clone https://github.com/joaoAlves77/to-do-API.git
cd to-do-API
npm install
```

2. Copie o `.env.example` para `.env` e preencha:

```env
PORT=3000

PG_DB=todo_db
PG_USER=postgres
PG_PASSWORD=sua_senha
PG_PORT=5432
# opcionais
PG_HOST=localhost
PG_LOGGING=false
```

`PG_DB`, `PG_USER` e `PG_PASSWORD` são obrigatórias: sem elas, `src/instances/pg.ts` lança um erro ao iniciar.

3. Crie a tabela de tarefas:

```sql
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  done BOOLEAN DEFAULT false
);
```

Outra opção é chamar `initDatabase()` (de `src/instances/pg.ts`) antes de `server.listen`, que roda `sequelize.sync()` e cria a tabela automaticamente.

4. Rode o servidor:

```bash
npm run dev
```

O servidor sobe em `http://localhost:3000` (ou na porta definida em `PORT`).

## Endpoints

Base: `http://localhost:3000`

O corpo pode ser enviado como JSON ou `x-www-form-urlencoded`.

| Método | Rota | Body | Resposta |
|---|---|---|---|
| GET | `/todos` | | `{ list: [{ id, title, done }] }` |
| POST | `/todos` | `title` (obrigatório), `done` (opcional) | `201 { item: { id, title, done } }` |
| PUT | `/todos/:id` | `title` e/ou `done` (opcionais) | `{ item: { id, title, done } }` |
| DELETE | `/todos/:id` | | `{}` |

- `POST /todos` sem `title` retorna `{ error: "Dados não enviados" }`.
- No `PUT`, o campo `done` é lido como texto e aceita `"true"`, `"false"`, `"1"` ou `"0"`.
- `PUT /todos/:id` com um id inexistente retorna `{ error: "Tarefa não encontrada" }`.

## Exemplos com curl

```bash
# criar
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"title":"Comprar leite"}'

# listar
curl http://localhost:3000/todos

# marcar como feita
curl -X PUT http://localhost:3000/todos/1 -H "Content-Type: application/json" -d '{"done":"true"}'

# remover
curl -X DELETE http://localhost:3000/todos/1
```

## Próximos passos

- Validação dos dados de entrada e códigos HTTP de erro (400/404)
- Migrations com Sequelize CLI em vez de `sync()`
- Testes automatizados
