# 🧪 Testes de Integração

## Checklist manual de testes

### GitHub API
- [ ] Busca por usuário válido retorna repositórios
- [ ] Busca por usuário inexistente exibe mensagem de erro
- [ ] Limite de requisições sem token (60/hora) é tratado corretamente

### Interface
- [ ] Página `index.html` abre corretamente no navegador
- [ ] Página `dashboard.html` exibe estatísticas
- [ ] Layout responsivo funciona em mobile (360px)
- [ ] Cards de projeto exibem nome, descrição, linguagem e stars

### Segurança
- [ ] Arquivo `.env` não aparece no `git status`
- [ ] Nenhum token está hardcoded no código
- [ ] `.gitignore` está funcionando corretamente

## Como executar

Abra o arquivo `src/pages/index.html` no navegador e realize os testes acima manualmente.
