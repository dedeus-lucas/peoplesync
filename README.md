# PeopleSync

## 🇧🇷 Versão em Português

PeopleSync é uma aplicação web **full-stack** simples para gerenciamento de usuários.
O projeto demonstra uma arquitetura clara separando **API backend** e **interface frontend**, com foco em boas práticas modernas de desenvolvimento em JavaScript.

Este projeto foi desenvolvido como parte de portfólio para demonstrar habilidades em:

* desenvolvimento de APIs
* integração frontend + backend
* organização de arquitetura
* criação de interfaces modernas

---

# 🚀 Tecnologias Utilizadas

### Frontend

* React
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Outros

* REST API
* JavaScript (ES6+)

---

# 🏗 Arquitetura do Projeto

O projeto segue uma arquitetura **cliente-servidor**, separando responsabilidades entre frontend e backend.

Estrutura do projeto:

```id="ptstruct1"
peoplesync
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   └── server.js
│
└── frontend
    ├── src
    │   ├── components
    │   │   ├── UserForm.jsx
    │   │   └── UserList.jsx
    │   ├── services
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
```

### Backend

O backend expõe uma **API REST** responsável por:

* cadastrar usuários
* listar usuários cadastrados

A API foi construída utilizando **Node.js com Express**, separando responsabilidades entre rotas, controladores e modelos.

### Frontend

O frontend foi desenvolvido com **React**, consumindo a API por meio de requisições HTTP.

Responsabilidades principais:

* exibir lista de usuários
* formulário para cadastro de usuário
* feedback visual após cadastro

A interface utiliza **Tailwind CSS** para estilização.

---

# 📡 Documentação da API

Base URL:

```id="ptbaseurl"
http://localhost:3000
```

---

## Criar Usuário

Cria um novo usuário no sistema.

Endpoint:

```id="ptcreateendpoint"
POST /users
```

Body da requisição:

```json id="ptcreatebody"
{
  "fullName": "João Silva",
  "email": "joao@email.com",
  "password": "123456"
}
```

Resposta:

```json id="ptcreateresponse"
{
  "id": 1,
  "fullName": "João Silva",
  "email": "joao@email.com"
}
```

---

## Listar Usuários

Retorna todos os usuários cadastrados.

Endpoint:

```id="ptlistendpoint"
GET /users
```

Resposta:

```json id="ptlistresponse"
[
  {
    "id": 1,
    "fullName": "João Silva",
    "email": "joao@email.com"
  }
]
```

---

# 💻 Como Executar o Projeto

## 1️⃣ Clonar o repositório

```id="ptclone"
git clone https://github.com/seu-usuario/peoplesync.git
```

---

## 2️⃣ Instalar dependências do backend

```id="ptbackendinstall"
cd backend
npm install
```

Executar o backend:

```id="ptbackendrun"
npm start
```

Servidor disponível em:

```id="ptbackendurl"
http://localhost:3000
```

---

## 3️⃣ Instalar dependências do frontend

Abra outro terminal:

```id="ptfrontendinstall"
cd frontend
npm install
```

Executar frontend:

```id="ptfrontendrun"
npm run dev
```

Aplicação disponível em:

```id="ptfrontendurl"
http://localhost:5173
```

---

# ✨ Funcionalidades

* Cadastro de usuários
* Listagem de usuários cadastrados
* Atualização automática da lista
* Feedback visual ao cadastrar usuário
* Interface responsiva

---

# 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para demonstrar:

* desenvolvimento full-stack
* criação de APIs REST
* integração entre frontend e backend
* organização de código em projetos reais
* criação de interfaces modernas

---

# 📌 Possíveis Melhorias Futuras

* autenticação de usuários
* integração com banco de dados
* editar e remover usuários
* validação de formulário
* containerização com Docker
* deploy em nuvem

---

# 📄 Licença

Este projeto está disponível sob a licença MIT.

---

---

# 🇺🇸 English Version

PeopleSync is a simple **full-stack web application** for managing users.
The project demonstrates a clean architecture separating **backend API** and **frontend interface**, focusing on modern JavaScript development practices.

This project was developed as a portfolio project to showcase skills in:

* API development
* frontend and backend integration
* project architecture
* modern UI development

---

# 🚀 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Other

* REST API
* JavaScript (ES6+)

---

# 🏗 Project Architecture

The project follows a **client-server architecture**, separating frontend and backend responsibilities.

Project structure:

```id="enstruct1"
peoplesync
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   └── server.js
│
└── frontend
    ├── src
    │   ├── components
    │   │   ├── UserForm.jsx
    │   │   └── UserList.jsx
    │   ├── services
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
```

---

# 📡 API Documentation

Base URL:

```id="enbaseurl"
http://localhost:3000
```

---

## Create User

Creates a new user in the system.

Endpoint:

```id="encreateendpoint"
POST /users
```

Request body:

```json id="encreatebody"
{
  "fullName": "John Doe",
  "email": "john@email.com",
  "password": "123456"
}
```

Response:

```json id="encreateresponse"
{
  "id": 1,
  "fullName": "John Doe",
  "email": "john@email.com"
}
```

---

## List Users

Returns all registered users.

Endpoint:

```id="enlistendpoint"
GET /users
```

Response:

```json id="enlistresponse"
[
  {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@email.com"
  }
]
```

---

# 💻 Running the Project

## Clone repository

```id="enclone"
git clone https://github.com/your-username/peoplesync.git
```

---

## Install backend dependencies

```id="enbackendinstall"
cd backend
npm install
```

Run backend:

```id="enbackendrun"
npm start
```

Server runs at:

```id="enbackendurl"
http://localhost:3000
```

---

## Install frontend dependencies

Open another terminal:

```id="enfrontendinstall"
cd frontend
npm install
```

Run frontend:

```id="enfrontendrun"
npm run dev
```

Frontend runs at:

```id="enfrontendurl"
http://localhost:5173
```

---

# ✨ Features

* Create new users
* Display registered users
* Automatic list update
* Success feedback notification
* Responsive UI

---

# 📄 License

This project is available under the MIT License.
