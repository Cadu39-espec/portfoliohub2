# 📖 Guia de Configuração

## Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- Conta no GitHub
- Git instalado

## Instalação

```bash
git clone https://github.com/Cadu39-espec/portfoliohub2.git
cd portfoliohub2
open src/pages/index.html
```

## Usando com token (opcional)

Para aumentar o limite de requisições da API:

1. Acesse: GitHub → Settings → Developer settings → Personal access tokens
2. Gere um token com permissão `public_repo`
3. Na aplicação, o token pode ser salvo via `localStorage` no console do navegador:

```javascript
localStorage.setItem('gh_token', 'seu_token_aqui')
```

> ⚠️ **Nunca** coloque o token diretamente no código ou suba para o GitHub!

## GitHub Pages (Deploy)

O arquivo `.github/workflows/deploy.yml` faz o deploy automático ao fazer push na branch `main`.

Ative em: **Settings → Pages → Source: gh-pages branch**
