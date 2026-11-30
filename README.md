<h1 align="center">📓 Faby Blog</h1>

<p align="center">
  Um caderno aberto de ideias, leituras, tecnologia e pensamentos do dia a dia.<br/>
  Blog pessoal full stack, moderno e totalmente responsivo.
</p>

<p align="center">
  <a href="https://fabyblog.netlify.app"><b>🌐 Acessar o blog</b></a> ·
  <a href="https://bloggpessoal-backend.onrender.com">⚙️ API (backend)</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-17-61DAFB?logo=react&logoColor=white" alt="React 17"/>
  <img src="https://img.shields.io/badge/TypeScript-4-3178C6?logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Redux-store-764ABC?logo=redux&logoColor=white" alt="Redux"/>
  <img src="https://img.shields.io/badge/Netlify-deploy-00C7B7?logo=netlify&logoColor=white" alt="Netlify"/>
</p>

## Repositório do Back-end

<a href="https://github.com/fabyolafc/blog-back">
<img width="282" src="https://github-readme-stats.vercel.app/api/pin/?username=fabyolafc&repo=blog-back&theme=tokyonight" alt="dev-tasks"/>
</a>
---

## ✨ Preview

<p align="center">
  <img src="docs/login.png" alt="Tela de login" width="900"/>
</p>

| Início | Temas |
| :---: | :---: |
| <img src="docs/home.png" alt="Página inicial" width="440"/> | <img src="docs/temas.png" alt="Mural de temas" width="440"/> |

<p align="center">
  <img src="docs/perfil.png" alt="Perfil" width="700"/>
</p>

---

## 📚 Sobre o projeto

O **Faby Blog** é um blog pessoal onde é possível cadastrar-se, entrar, escrever postagens e organizá-las por temas.
O visual foi pensado como um **caderno de anotações**: folhas pautadas com margem e espiral, fita adesiva,
post-its em um mural de cortiça, letra manuscrita e uma paleta inspirada em livros — vinho, creme e verde-sálvia.

### Funcionalidades

- 🔐 **Cadastro e login** com autenticação por token (JWT) — a sessão continua ativa ao atualizar a página
- ⏳ **Sessão expirada**: logout automático com aviso quando o token vence
- ✍️ **Postagens**: criar, listar, editar e apagar — editar/apagar aparecem só para a autora do post
- 📖 **Página de leitura** do post completo, com letra capitular e tempo estimado de leitura
- 🔎 **Busca** por título ou texto (ignora acentos) + **filtro por tema**
- 📝 **Rascunho automático** ao escrever uma nova postagem e **contador de caracteres**
- 🏷️ **Temas**: CRUD completo exibido como post-its em um mural
- 👤 **Perfil**: dados do usuário, edição de perfil e lista das próprias postagens
- 🌙 **Modo noturno** para leitura (o tema claro é o padrão; o site lembra a sua escolha)
- 📱 **Totalmente responsivo**: menu hambúrguer, layouts adaptados para celular, tablet e desktop
- 🧭 **Página 404** personalizada, notificações (toasts) e estados de carregamento/vazio

---

## 🛠️ Tecnologias

**Front-end**

- [React 17](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [React Router v6](https://reactrouter.com/) — rotas
- [Redux](https://redux.js.org/) + React Redux — token e id do usuário
- [Axios](https://axios-http.com/) — consumo da API
- [React Toastify](https://fkhadra.github.io/react-toastify/) — notificações
- [MUI Icons](https://mui.com/material-ui/material-icons/) — ícones
- CSS puro com variáveis (design tokens) e fontes Google: *Playfair Display*, *Nunito* e *Caveat*

**Back-end** (repositório separado) — API REST hospedada no [Render](https://render.com).

**Deploy** — front-end na [Netlify](https://www.netlify.com/).

---

## 🚀 Como rodar localmente

Pré-requisitos: [Node.js](https://nodejs.org/) (16 ou superior) e npm.

```bash
# clone o repositório
git clone https://github.com/fabyolafc/blog-react.git
cd blog-react/blog-pessoal

# instale as dependências
npm install

# inicie o projeto
npm start
```

> **Node 17 ou superior:** o `react-scripts 4` precisa da opção de OpenSSL legado.
>
> - PowerShell: `$env:NODE_OPTIONS='--openssl-legacy-provider'; npm start`
> - Bash: `NODE_OPTIONS=--openssl-legacy-provider npm start`

Acesse **http://localhost:3000**.

> ☕ O backend está no plano gratuito do Render e "dorme" quando fica parado — a primeira requisição pode levar até 1 minuto.

---

## 📁 Estrutura

```
blog-pessoal/
├── public/               # index.html, favicon e foto da autora
└── src/
    ├── components/
    │   ├── estaticos/    # Navbar e Footer
    │   ├── postagens/    # lista, card, formulário, modal e exclusão de posts
    │   ├── temas/        # mural, formulário e exclusão de temas
    │   └── ui/           # Modal e cartão de confirmação reutilizáveis
    ├── hooks/            # useAuth (token + redirecionamento)
    ├── models/           # interfaces TypeScript
    ├── paginas/          # Login, Cadastro, Home, Perfil e Configurações
    ├── services/         # instância do Axios e chamadas à API
    ├── store/            # Redux (token e id)
    ├── utils/            # notificações e formatação de datas
    └── index.css         # tema global (cores, fontes, botões, formulários)
```

---

## 👩🏽‍💻 Autora

<img src="blog-pessoal/public/fotoAutora.jpeg" alt="Fabyola Campos" width="110" align="left" style="border-radius:50%; margin-right:16px"/>

**Fabyola Campos**

Apaixonada por tecnologia, livros e café. Sempre em busca de aprender algo novo a cada página.

[LinkedIn](https://www.linkedin.com/in/fabyola-campos/) · [GitHub](https://github.com/fabyolafc) · [Portfólio](https://fabyola.netlify.app) · [Instagram](https://www.instagram.com/fabyolacampos/)

<br clear="left"/>

---

<p align="center">Feito com ☕ e páginas viradas.</p>
