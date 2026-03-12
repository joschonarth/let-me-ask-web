<div align="center">

<img alt="let me ask" src="./public/favicon.svg" />

# 💬 let me ask

*Pergunte, e a IA responde.*

<img src="https://img.shields.io/github/last-commit/joschonarth/let-me-ask-web?style=default&logo=git&logoColor=white&color=835AFD&labelColor=27272a" alt="last-commit">
<img src="https://img.shields.io/github/languages/top/joschonarth/let-me-ask-web?style=default&color=835AFD&labelColor=27272a" alt="repo-top-language">
<img src="https://img.shields.io/github/languages/count/joschonarth/let-me-ask-web?style=default&color=835AFD&labelColor=27272a" alt="repo-language-count">

---

📃 [Sobre](#-sobre)&nbsp;&nbsp;•&nbsp;&nbsp;
🛠️ [Tecnologias](#️-tecnologias)&nbsp;&nbsp;•&nbsp;&nbsp;
✨ [Funcionalidades](#-funcionalidades)&nbsp;&nbsp;•&nbsp;&nbsp;
🚀 [Como rodar](#-como-rodar)

</div>

---

<img width="1366" height="695" alt="screencapture-localhost-5173-2026-03-12-19_26_21" src="https://github.com/user-attachments/assets/73114b89-619a-4bc3-8405-86dfbffb59e0" />

---

## 📃 Sobre

O **let me ask** é uma aplicação web de perguntas e respostas voltada para aulas e transmissões ao vivo. O apresentador grava um áudio com o conteúdo da aula ou explicação, e os participantes podem fazer perguntas que são respondidas automaticamente pelo **Google Gemini** com base no que foi dito na gravação — evitando que dúvidas já abordadas no conteúdo precisem ser respondidas manualmente. Esse é o frontend que e construído com **React**, **Vite**, **Tailwind CSS** e **shadcn/ui**.

---

## 🛠️ Tecnologias

- ⚛️ **[React](https://react.dev/)** — Biblioteca para construção de interfaces declarativas.
- ⚡ **[Vite](https://vitejs.dev/)** — Build tool moderna com hot reload ultrarrápido.
- 🟦 **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática e segurança em tempo de desenvolvimento.
- 🎨 **[Tailwind CSS](https://tailwindcss.com/)** — Estilização utilitária direto no JSX.
- 🧩 **[shadcn/ui](https://ui.shadcn.com/)** — Componentes acessíveis e personalizáveis baseados em Radix UI.
- 🏝️ **[TanStack Query](https://tanstack.com/query)** — Gerenciamento de estado assíncrono, cache e sincronização de dados.
- 📋 **[React Hook Form](https://react-hook-form.com/)** — Gerenciamento de formulários performático e flexível.
- 🛣️ **[React Router DOM](https://reactrouter.com/)** — Roteamento declarativo para aplicações React.
- 🛡️ **[Zod](https://zod.dev/)** — Validação e parsing de schemas com inferência de tipos.
- 📅 **[Day.js](https://day.js.org/)** — Manipulação e formatação de datas leve e imutável.
- 🔍 **[Biome](https://biomejs.dev/)** — Linting e formatação de código de alta performance.

---

## ✨ Funcionalidades

- [x] 🎙️ Gravação de áudio diretamente no navegador
- [x] 🤖 Transcrição automática do áudio com Google Gemini
- [x] 💬 Geração de respostas contextuais baseadas no conteúdo do áudio
- [x] 🔍 Geração de embeddings para análise de similaridade entre perguntas
- [x] ❓ Criação e listagem de perguntas por sala
- [x] 🏠 Criação e gerenciamento de salas

---

## 🚀 Como rodar

### 📋 Pré-requisitos

- 🟩 [Node.js 18+](https://nodejs.org/)
- 📦 [npm](https://www.npmjs.com/)
- 🔌 API do **let me ask** em execução — veja o repositório: **[let-me-ask-server](https://github.com/joschonarth/let-me-ask-server)**

### 🔧 Instalação

1. Clone o repositório:

    ```bash
    git clone https://github.com/joschonarth/let-me-ask-web.git
    ```

2. Acesse a pasta do projeto:

    ```bash
    cd let-me-ask-web
    ```

3. Instale as dependências:

    ```bash
    npm install
    ```

### 🔌 API

Este projeto consome a **let me ask API**, que precisa estar disponível para que a aplicação funcione corretamente. Siga as instruções do repositório abaixo para rodá-la:

👉 **[let-me-ask-server](https://github.com/joschonarth/let-me-ask-server)**

### ▶️ Execução

```bash
npm run dev
```

Acesse **[http://localhost:5173](http://localhost:5173)** no navegador.

---

## ⭐ Apoie este Projeto

Se curtiu o projeto, deixe uma ⭐ aqui no GitHub — isso ajuda muito!

---

<div align="center">

Feito com ♥ por **[João Otávio Schonarth](https://github.com/joschonarth)**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/joschonarth)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:joschonarth@gmail.com)

</div>
