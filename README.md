# Portfólio — Larissa França

#  Larissa França | Portfólio

Portfólio pessoal desenvolvido com React, com o objetivo de apresentar minha trajetória acadêmica, habilidades e projetos na área de tecnologia.

Atualmente, sou estudante do 1º período de **Engenharia de Software no CEUMA** e estou desenvolvendo meus conhecimentos em programação e desenvolvimento Full Stack.

O projeto faz parte da construção da minha experiência prática com React, organização de aplicações e desenvolvimento de interfaces modernas e responsivas.

##  Tecnologias utilizadas

- **React** – construção da interface por meio de componentes.
- **Vite** – ferramenta de desenvolvimento e inicialização do projeto.
- **React Router DOM** – gerenciamento das rotas e navegação entre páginas.
- **Tailwind CSS** – estilização da aplicação.
- **JavaScript** – lógica e interatividade.
- **Context API** – gerenciamento global do tema da aplicação.
- **LocalStorage** – armazenamento da preferência de tema do usuário.
- **Fetch API** – comunicação com uma API externa.

## 📁 Estrutura do projeto

A aplicação foi organizada em pastas para facilitar a manutenção, a reutilização de código e o crescimento do projeto.

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   └── Card.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx
│   └── Contact.jsx
│
├── services/
│   └── api.js
│
├── contexts/
│   └── ThemeContext.jsx
│
├── hooks/
│
├── App.jsx
├── main.jsx
└── index.css
```

## Funcionalidades

- Navegação entre páginas utilizando React Router DOM.
- Layout principal compartilhado entre as páginas.
- Componentes reutilizáveis para manter a padronização visual.
- Estilização com Tailwind CSS.
- Alternância entre tema claro e escuro.
- Preferência de tema salva no LocalStorage.
- Integração com API externa utilizando Fetch API.
- Interface responsiva e adaptada para diferentes tamanhos de tela.

## ⚙️ Como executar o projeto

Para executar a aplicação localmente, siga os passos:

**1. Clone o repositório**

```bash
git clone https://github.com/larissagsfrancaa/portfolio-larissa-franca.git
```

**2. Entre na pasta do projeto**

```bash
cd portfolio-larissa-franca
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o servidor de desenvolvimento**

```bash
npm run dev
```

Depois, acesse o endereço exibido no terminal para visualizar a aplicação no navegador.

## Reflexão sobre a arquitetura do projeto

A separação entre `pages`, `components` e `services` é importante porque ajuda a manter o código organizado e facilita o desenvolvimento conforme a aplicação cresce.

A pasta `pages` reúne as páginas principais da aplicação, enquanto `components` armazena elementos reutilizáveis, como botões, cartões, cabeçalho e rodapé. Dessa forma, é possível utilizar os mesmos componentes em diferentes partes do projeto sem precisar escrever o mesmo código várias vezes.

Já a pasta `services` concentra a lógica responsável pela comunicação com APIs externas. Isso evita misturar as chamadas de dados com a estrutura visual das páginas, deixando o código mais organizado e fácil de manter.

Essa divisão também facilita a identificação de erros, a manutenção e a implementação de novas funcionalidades. Por isso, considero a organização da arquitetura uma parte fundamental no desenvolvimento de aplicações React.

## Objetivo do projeto

Este portfólio está sendo desenvolvido como parte da minha jornada acadêmica em Engenharia de Software, colocando em prática os conhecimentos adquiridos durante os estudos.

A proposta é evoluir o projeto gradualmente, adicionando novas funcionalidades e aprimorando minhas habilidades em desenvolvimento web.

---

**Desenvolvido por Larissa França**

GitHub: [@larissagsfrancaa](https://github.com/larissagsfrancaa)


