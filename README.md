# 🌍 WorldExplorer

Portal de consulta de países do mundo, desenvolvido com **Next.js 14** e **App Router**.

A aplicação consome a [RestCountries API](https://restcountries.com) para exibir informações detalhadas sobre qualquer país, incluindo capital, população, bandeira, idiomas, moedas e fusos horários.

---

## ⚙️ Configuração da variável de ambiente

Crie um arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

```env
NEXT_PUBLIC_API_URL=https://restcountries.com/v3.1
```

> ⚠️ Nunca suba o arquivo `.env.local` para o repositório. Ele já está no `.gitignore`.

---

## 🚀 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse http://localhost:3000 no navegador.

---

## 📁 Estrutura do projeto

```
worldexplorer/
├── app/
│   ├── page.tsx           ← Tela principal com busca
│   ├── layout.tsx         ← Layout raiz
│   ├── sobre/
│   │   └── page.tsx       ← Rota estática /sobre
│   └── pais/
│       └── [name]/
│           └── page.tsx   ← Rota dinâmica /pais/:name
├── components/
│   ├── CountryCard.tsx    ← Componente de exibição do país
│   └── SearchBar.tsx      ← Componente de busca
├── .env.local             ← URL base da API (não versionado)
└── README.md
```

---

## 🛠 Tecnologias

- Next.js 14 com App Router
- TypeScript
- Tailwind CSS
- RestCountries API

---

**Disciplina:** Programação e Design para Web III — FAETERJ Barra Mansa  
**Professor:** Vinicius Almeida | **Período:** 2026/1
