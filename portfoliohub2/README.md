# 🚀 PortfolioHUB

Plataforma centralizada para exibir e gerenciar projetos e portfólios digitais, integrada ao GitHub e com apoio do Google Gemini.

---

## 📋 Sobre o Projeto

O **PortfolioHUB** é uma plataforma web que centraliza todos os seus projetos do GitHub em um portfólio digital profissional. Ele busca automaticamente seus repositórios via GitHub API e os exibe de forma organizada e visualmente atrativa.

---

## ✨ Funcionalidades

- 🔗 **Integração com GitHub API** — exibe repositórios automaticamente
- 📊 **Dashboard** com estatísticas dos projetos (total, stars, forks)
- 🌐 **Portfólio público** para compartilhar com recrutadores
- 🤖 **Apoiado pelo Gemini** em segurança e boas práticas
- 📱 **Responsivo** — funciona em mobile, tablet e desktop

---

## 🗂️ Estrutura do Projeto

```
portfoliohub2/
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD com GitHub Actions
├── src/
│   ├── components/
│   │   ├── Header.html         # Cabeçalho da aplicação
│   │   └── ProjectCard.html    # Card de projeto
│   ├── pages/
│   │   ├── index.html          # Página principal (portfólio)
│   │   └── dashboard.html      # Dashboard do usuário
│   └── assets/
│       ├── css/
│       │   └── style.css       # Estilos globais
│       └── js/
│           └── app.js          # Lógica principal
├── docs/
│   └── setup.md                # Guia de configuração
├── tests/
│   └── test_integration.md     # Testes de integração
├── .gitignore
├── CONTRIBUTING.md
├── CODEOWNERS
└── README.md
```

---

## 🚀 Como Usar

### 1. Clone o repositório

```bash
git clone https://github.com/Cadu39-espec/portfoliohub2.git
cd portfoliohub2
```

### 2. Abra no navegador

```bash
# Abra diretamente
open src/pages/index.html
```

### 3. Busque seus projetos

Digite seu **usuário do GitHub** na barra de busca e clique em **"Buscar Projetos"**.

---

## 🔒 Segurança

- 🔑 **Nunca** coloque tokens no código-fonte
- 🛡️ Branch `main` protegida contra push direto
- 🔍 Secret Scanning ativado
- 🤖 Dependabot configurado

---

## 🤝 Como Contribuir

Leia o [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir um Pull Request.

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais — Desafio PortfolioHUB + IA Gemini.

Desenvolvido com apoio do **Google Gemini** ✨
