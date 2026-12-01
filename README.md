# to-do-API

https://github.com/user-attachments/assets/54d35dc6-59cf-4630-b073-d9d233376596

Uma API simples de tarefas (to-do) construída com Node.js, TypeScript, Express e Sequelize (Postgres).

Este projeto expõe endpoints REST para listar, criar, atualizar e remover tarefas. Serve como uma base para pequenos projetos ou como ponto de partida para aprender integração entre Express + Sequelize + Postgres em TypeScript.

## Conteúdo

- `src/server.ts` - configuração e inicialização do servidor Express.
- `src/routes/api.ts` - definição das rotas: GET /todos, POST /todos, PUT /todos/:id, DELETE /todos/:id.
- `src/controllers/todo-controller.ts` - lógica dos endpoints (list, add, update, remove).
- `src/models/todo.ts` - modelo Sequelize para a tabela `todos`.
- `src/instances/pg.ts` - configuração da conexão Sequelize com PostgreSQL e função `initDatabase`.
- `package.json` - scripts e dependências.

## Requisitos

- Node.js (recomenda-se LTS)
- Postgres em execução (local ou remoto)
- TypeScript e dependências do projeto (instaladas via npm)

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis mínimas:

- PG_DB - nome do banco de dados Postgres
- PG_USER - usuário do banco
- PG_PASSWORD - senha do usuário
- PG_HOST - host do Postgres (opcional, padrão: localhost)
- PG_PORT - porta do Postgres (opcional, padrão: 5432)
- PG_LOGGING - se igual a `true` o Sequelize exibirá logs SQL (opcional)
- PORT - porta onde o servidor Express irá rodar (opcional, padrão: 3000)

Exemplo `.env`:

PG_DB=todo_db
PG_USER=postgres
PG_PASSWORD=secret
PG_HOST=localhost
PG_PORT=5432
PG_LOGGING=false
PORT=3000

Observação: o arquivo `src/instances/pg.ts` lançará um erro se `PG_DB`, `PG_USER` ou `PG_PASSWORD` não estiverem definidos.

## Instalação

1. Instale dependências:

```bash
npm install
```

2. Crie o arquivo `.env` conforme o exemplo acima e garanta que o Postgres esteja acessível.

3. Rode a aplicação em modo de desenvolvimento (usa `ts-node`):

```bash
npm run dev
```

O servidor por padrão escutará na porta definida em `PORT` ou 3000. Ao iniciar você verá no console:

🚀 Servidor rodando em http://localhost:3000

## Inicializar ou sincronizar o banco

O projeto utiliza Sequelize e contém a função `initDatabase` em `src/instances/pg.ts` que autentica a conexão e chama `sequelize.sync()` para criar a tabela se necessário. Atualmente o projeto não chama `initDatabase` automaticamente no `server.ts` — se desejar forçar a sincronização, importe e chame `initDatabase()` antes de iniciar o servidor, por exemplo:

```ts
import { initDatabase } from "./instances/pg";

(async () => {
  await initDatabase();
  server.listen(port, () => console.log(`Servidor rodando...`));
})();
```

Cuidado: `initDatabase(true)` com `force=true` irá dropar e recriar as tabelas, apagando dados.

## Endpoints

Base: http://localhost:3000

- GET /todos

  - Descrição: retorna a lista de tarefas.
  - Resposta (200): { list: [ { id, title, done }, ... ] }

- POST /todos

  - Descrição: cria uma nova tarefa.
  - Body (JSON): { "title": "Texto da tarefa", "done": false }
  - Resposta (201): { item: { id, title, done } }
  - Erro: se `title` não for enviado, a resposta será { error: 'Dados não enviados' }

- PUT /todos/:id

  - Descrição: atualiza uma tarefa existente (title e/ou done).
  - Params: `id` - id numérico da tarefa.
  - Body (JSON) aceito:
    - `title` - novo título (opcional)
    - `done` - valor que será convertido para booleano; aceita strings 'true','false','1','0' (opcional)
  - Resposta (200): { item: { id, title, done } }
  - Erro: se tarefa não encontrada, retorna { error: 'Tarefa não encontrada' }

- DELETE /todos/:id
  - Descrição: remove a tarefa com o id informado.
  - Resposta (200): {} (vazio)

## Exemplo de uso com curl

Criar tarefa:

```bash
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d "{\"title\":\"Comprar leite\"}"
```

Listar tarefas:

```bash
curl http://localhost:3000/todos
```

Atualizar tarefa (marcar como feita):

```bash
curl -X PUT http://localhost:3000/todos/1 -H "Content-Type: application/json" -d "{\"done\":\"true\"}"
```

Remover tarefa:

```bash
curl -X DELETE http://localhost:3000/todos/1
```

## Postman / Collection

Você mencionou que tem uma collection do Postman — a imagem anexada mostra os endpoints:

- GET pegar tarefas
- POST Adicionar tarefas
- PUT update
- DEL remove

Importe a collection no Postman e aponte para `http://localhost:3000` como base. Se quiser, posso gerar e adicionar um arquivo `postman_collection.json` no repositório com as rotas já configuradas — me avise se deseja isso.

## Contrato rápido (inputs/outputs)

- GET /todos -> { list: Todo[] }
- POST /todos { title, done? } -> 201 { item: Todo }
- PUT /todos/:id { title?, done? } -> 200 { item: Todo } | { error }
- DELETE /todos/:id -> 200 {}

Todo shape:

- id: number
- title: string
- done: boolean

## Observações e melhorias sugeridas

- Chamar `initDatabase()` no boot para garantir que a tabela exista automaticamente.
- Adicionar validações mais robustas (ex.: validar tipos de `done`, maior tratamento de erros e códigos HTTP apropriados).
- Adicionar testes unitários e integração.
- Fornecer migrations com Sequelize-CLI em vez de sync({force}) para produção.
- Adicionar autenticação (JWT) se a API for expor dados reais.

## Licença

Projeto simples de exemplo — sem licença definida. Se quiser, posso adicionar um `LICENSE` (MIT por padrão).

---

Se quiser, atualizo o README com a collection do Postman exportada como `postman_collection.json` e adiciono exemplos prontos no Postman. Próximo passo: salvo o README no repositório (agora) e marco os outros itens.

# to-do-API
