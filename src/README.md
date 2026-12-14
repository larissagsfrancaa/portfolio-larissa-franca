# Portfólio — Larissa França

Portfólio pessoal desenvolvido com React para apresentar minha trajetória acadêmica, tecnologias estudadas e projetos publicados no GitHub.

**GitHub:** https://github.com/larissagsfrancaa  
**Deploy:** _adicione aqui o endereço publicado na Vercel ou Netlify._

## Prévia do projeto

Adicione as capturas de tela da versão final em `docs/` após executar e publicar o projeto.

```md
![Página inicial — Desktop](docs/desktop-inicio.png)
![Página inicial — Mobile](docs/mobile-inicio.png)
![Página de projetos](docs/desktop-projetos.png)
```

## Funcionalidades

- Página inicial com apresentação pessoal e dados do GitHub.
- Página Sobre com trajetória, formação e tecnologias estudadas.
- Listagem de repositórios públicos consumidos pela API do GitHub.
- Busca por nome ou descrição e filtro por linguagem.
- Página dinâmica com detalhes de cada repositório.
- Página de contato com identificador `larissagsfranca` e opção para copiar.
- Alternância entre tema claro e escuro, com preferência salva no navegador.
- Layout responsivo para celular, tablet e desktop.
- Página 404 para endereços inexistentes.

## Tecnologias utilizadas

- React 18
- Vite
- JavaScript
- Tailwind CSS 4
- React Router DOM
- Context API
- Lucide React
- Fetch API e API REST pública do GitHub
- LocalStorage
- Vercel / Netlify

## Estrutura de pastas

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── ProjectCard.jsx
│   ├── SectionTitle.jsx
│   └── Status.jsx
├── contexts/
│   └── ThemeContext.jsx
├── hooks/
│   └── useTyping.js
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── ProjectDetail.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## Como executar localmente

Pré-requisito: Node.js instalado.

```bash
git clone https://github.com/larissagsfrancaa/portfolio-larissa-franca.git
cd portfolio-larissa-franca
npm install
npm run dev
```

Acesse o endereço local apresentado pelo Vite no terminal.

## Build de produção

```bash
npm run build
npm run preview
```

O comando `npm run build` gera a pasta `dist`, que contém os arquivos otimizados para publicação.

## Deploy e SPA Fallback

O projeto pode ser publicado na Vercel ou Netlify.

- Vercel: importar o repositório, manter o comando de build `npm run build` e a pasta de saída `dist`.
- Netlify: usar o comando `npm run build` e a pasta `dist`.

O arquivo `vercel.json` configura o redirecionamento das rotas para `index.html`. O arquivo `public/_redirects` contém a regra equivalente para Netlify:

```text
/* /index.html 200
```

Essa configuração permite que o React Router controle as rotas quando alguém acessa diretamente uma página interna ou atualiza o navegador.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Ter um projeto documentado e publicado demonstra que consigo organizar uma aplicação e conduzir seu desenvolvimento até uma versão acessível publicamente. O deploy permite que outras pessoas conheçam o resultado sem precisar configurar o projeto no próprio computador, enquanto o repositório mostra como o código foi estruturado e quais tecnologias foram utilizadas.

O README funciona como a apresentação inicial do projeto. Ele ajuda professores, recrutadores e outros desenvolvedores a entender rapidamente seu objetivo, suas funcionalidades, as ferramentas utilizadas e como executá-lo. Quando inclui instruções claras, imagens e o link do deploy, a documentação facilita a avaliação e transmite cuidado com a organização e a comunicação técnica.

## Contato

Identificador informado para contato: **larissagsfranca**  
GitHub: https://github.com/larissagsfrancaa

---

Desenvolvido por **Larissa França**.
