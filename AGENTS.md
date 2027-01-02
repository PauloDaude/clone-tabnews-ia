# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br), plataforma brasileira de conteúdo sobre tecnologia e programação, desenvolvido com apoio de agentes de IA. O objetivo é praticar e estudar o desenvolvimento do projeto original, usando agentes de IA como parte do fluxo de trabalho.

O projeto original é open source e serve de referência de produto e comportamento.

## Stack

- Next.js (App Router, diretório `app/`)
- React
- JavaScript

Use sempre as convenções modernas do Next.js: Server Components por padrão, `"use client"` só quando houver interatividade, e roteamento baseado em pastas.

## Princípios

- Simplicidade primeiro: o mínimo de código necessário, sem abstrações ou dependências especulativas.
- Antes de adicionar uma dependência, verifique se a plataforma ou o que já está instalado resolve.
- Mudanças pequenas e focadas, uma preocupação por commit.

## Testes

- Toda rota precisa de um teste e2e que acessa o servidor e o banco de dados de verdade, sem mocks.
- Os testes ficam em `tests/`. Suba o banco antes com `docker compose up -d --wait`.

## Fluxo de trabalho (GitHub Flow)

- A `main` está sempre pronta para deploy; não commite direto nela.
- Antes de começar, atualize a `main` (`git switch main && git pull --ff-only`) e crie a branch a partir dela.
- Toda mudança entra por Pull Request, com os checks verdes antes do merge.
- Depois do merge, apague a branch local e a remota.

## Idioma

- Conversa e documentação: português do Brasil.
- Mensagens de commit: inglês, no formato Conventional Commits (`feat:`, `fix:`, `docs:`...).

## Comandos

Os scripts disponíveis estão em `package.json`:

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: servidor de produção
- `npm test`: build e testes e2e (precisa do banco rodando)
- `docker compose up -d`: sobe o PostgreSQL local (credenciais em `.env.development`)
