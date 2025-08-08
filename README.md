# Hayrday

Aplicação Web de agendamento para cortes de cabelo.

## Autor
Aline Almeida

## Descrição
Este projeto permite gerenciar agendamentos de cortes de cabelo, com frontend em JavaScript e backend simulado usando json-server.

## Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/)

## Instalação

Clone o repositório e instale as dependências:
```
git clone
cd hayrday
npm install
```

## Como rodar o projeto

Execute o comando abaixo para iniciar o backend (json-server) e o frontend (webpack-dev-server) simultaneamente:
```
npm start
```

- O backend estará disponível em: [http://localhost:3333](http://localhost:3333)
- O frontend estará disponível em: [http://localhost:8080](http://localhost:8080) (ou porta configurada no webpack)

## Scripts disponíveis

- `npm run build` — Gera o build de produção do frontend.
- `npm run dev` — Inicia apenas o frontend em modo desenvolvimento.
- `npm run server` — Inicia apenas o backend (json-server).
- `npm start` — Inicia backend e frontend juntos.

## Estrutura dos dados

Os agendamentos são armazenados no arquivo `server.json` na raiz do projeto.

## Dependências principais

- [dayjs](https://www.npmjs.com/package/dayjs)
- [json-server](https://www.npmjs.com/package/json-server)
- [webpack](https://www.npmjs.com/package/webpack)
- [concurrently](https://www.npmjs.com/package/concurrently)

---

Sinta-se à vontade para contribuir ou sugerir melhorias!
