# 🚀 Portfólio Pedro Veiga

Um portfólio profissional moderno e responsivo desenvolvido com React, TypeScript e Tailwind CSS.

## ✨ Características

- 🎨 **Design Moderno**: Interface limpa e profissional com tema escuro/claro
- 📱 **Totalmente Responsivo**: Otimizado para todos os dispositivos
- ⚡ **Performance**: Animações suaves com Framer Motion
- 🌙 **Tema Escuro/Claro**: Alternância automática baseada na preferência do usuário
- 🚀 **SEO Otimizado**: Meta tags e estrutura semântica
- 📧 **Formulário de Contato**: Funcional com validação
- 🎯 **Navegação Suave**: Scroll automático para seções

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Build Tool**: Create React App
- **Deploy**: GitHub Pages

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Header.tsx      # Navegação principal
│   ├── Hero.tsx        # Seção de apresentação
│   ├── About.tsx       # Sobre mim
│   ├── Experience.tsx  # Experiência profissional
│   ├── Projects.tsx    # Portfólio de projetos
│   ├── Skills.tsx      # Habilidades técnicas
│   ├── Contact.tsx     # Formulário de contato
│   └── Footer.tsx      # Rodapé
├── App.tsx             # Componente principal
├── index.tsx           # Ponto de entrada
└── index.css           # Estilos globais
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js 16+ 
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/pedroveiga/portfolio.git
cd portfolio
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm start
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

### Build para Produção

```bash
npm run build
```

## 🌐 Deploy no GitHub Pages

1. Adicione o script de deploy no `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

2. Instale o gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Configure o repositório no `package.json`:
```json
{
  "homepage": "https://pedroveiga.github.io/portfolio"
}
```

4. Deploy:
```bash
npm run deploy
```

## 🎨 Personalização

### Cores
As cores principais podem ser alteradas no arquivo `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    // ... outras variações
  }
}
```

### Conteúdo
Edite os componentes para personalizar:
- Informações pessoais
- Experiência profissional
- Projetos
- Habilidades
- Informações de contato

### Imagens
Substitua as imagens placeholder por suas próprias:
- Foto de perfil
- Screenshots de projetos
- Logos de empresas

## 📱 Responsividade

O portfólio é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Scripts Disponíveis

- `npm start` - Executa em modo desenvolvimento
- `npm run build` - Cria build de produção
- `npm test` - Executa testes
- `npm run eject` - Ejecta configurações (irreversível)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests

## 📞 Contato

- **Email**: pedro@example.com
- **LinkedIn**: [pedroveiga](https://linkedin.com/in/pedroveiga)
- **GitHub**: [pedroveiga](https://github.com/pedroveiga)
- **Website**: [pedroveiga.dev](https://pedroveiga.dev)

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
