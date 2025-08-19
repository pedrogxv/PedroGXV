# 🚀 Guia de Deploy - GitHub Pages

Este guia explica como fazer o deploy do seu portfólio no GitHub Pages.

## 📋 Pré-requisitos

1. **Conta no GitHub**: Você precisa ter uma conta no GitHub
2. **Repositório**: O projeto deve estar em um repositório público no GitHub
3. **Node.js**: Versão 16 ou superior instalada localmente

## 🔧 Configuração Inicial

### 1. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em "New repository" ou "Novo repositório"
3. Configure o repositório:
   - **Repository name**: `portfolio` (ou o nome que preferir)
   - **Description**: "Meu portfólio profissional desenvolvido com React"
   - **Visibility**: Public
   - **Initialize with**: Não marque nenhuma opção
4. Clique em "Create repository"

### 2. Conectar Repositório Local

```bash
# Adicionar o repositório remoto
git remote add origin https://github.com/SEU_USUARIO/portfolio.git

# Fazer o primeiro push
git add .
git commit -m "Initial commit: Portfolio website"
git branch -M main
git push -u origin main
```

### 3. Configurar GitHub Pages

1. No seu repositório, vá em **Settings** (Configurações)
2. No menu lateral esquerdo, clique em **Pages**
3. Em **Source**, selecione **Deploy from a branch**
4. Em **Branch**, selecione **gh-pages** e clique em **Save**

## 🚀 Deploy Automático

### Opção 1: GitHub Actions (Recomendado)

O projeto já está configurado com GitHub Actions. Apenas:

1. Faça push para a branch `main`:
```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

2. O deploy acontecerá automaticamente em alguns minutos
3. Acesse `https://SEU_USUARIO.github.io/portfolio`

### Opção 2: Deploy Manual

Se preferir fazer o deploy manualmente:

```bash
# Instalar gh-pages (se ainda não instalou)
npm install --save-dev gh-pages

# Fazer o build e deploy
npm run deploy
```

## ⚙️ Configurações Personalizadas

### Alterar URL do Site

Edite o `package.json`:

```json
{
  "homepage": "https://SEU_USUARIO.github.io/NOME_DO_REPO"
}
```

### Alterar Nome do Repositório

Se quiser usar um nome diferente:

1. Renomeie o repositório no GitHub
2. Atualize a `homepage` no `package.json`
3. Atualize o remote:
```bash
git remote set-url origin https://github.com/SEU_USUARIO/NOVO_NOME.git
```

## 🔍 Verificando o Deploy

### Status do Deploy

1. Vá em **Actions** no seu repositório
2. Clique no workflow "Deploy to GitHub Pages"
3. Verifique se o job foi executado com sucesso

### Acessando o Site

- **URL**: `https://SEU_USUARIO.github.io/portfolio`
- **Primeiro acesso**: Pode demorar alguns minutos após o deploy
- **Cache**: Pode ser necessário fazer hard refresh (Ctrl+F5)

## 🐛 Solução de Problemas

### Erro 404

- Verifique se o repositório é público
- Confirme se o GitHub Pages está habilitado
- Aguarde alguns minutos após o deploy

### Erro de Build

- Verifique os logs em **Actions**
- Teste localmente com `npm run build`
- Verifique se todas as dependências estão instaladas

### Site não Atualiza

- Verifique se o deploy foi executado
- Aguarde alguns minutos
- Faça hard refresh no navegador

## 📱 Domínio Personalizado (Opcional)

Para usar um domínio próprio:

1. Compre um domínio (ex: `pedroveiga.dev`)
2. Configure os registros DNS:
   ```
   Type: CNAME
   Name: @
   Value: SEU_USUARIO.github.io
   ```
3. No GitHub Pages, adicione o domínio em **Custom domain**
4. Marque **Enforce HTTPS**

## 🔄 Atualizações

Para atualizar o site:

```bash
# Fazer as alterações
# Fazer commit e push
git add .
git commit -m "Update portfolio content"
git push origin main

# O deploy acontecerá automaticamente
```

## 📊 Monitoramento

- **GitHub Actions**: Acompanhe o status dos deploys
- **GitHub Pages**: Verifique o status do site
- **Analytics**: Considere adicionar Google Analytics

## 🎯 Próximos Passos

Após o deploy bem-sucedido:

1. **Teste o site** em diferentes dispositivos
2. **Verifique a performance** com Lighthouse
3. **Adicione analytics** se necessário
4. **Compartilhe o link** em suas redes profissionais
5. **Atualize regularmente** com novos projetos

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique a [documentação do GitHub Pages](https://docs.github.com/en/pages)
2. Consulte os [GitHub Actions](https://docs.github.com/en/actions)
3. Abra uma issue no repositório
4. Consulte a comunidade do GitHub

---

**🎉 Parabéns! Seu portfólio está online no GitHub Pages!**
