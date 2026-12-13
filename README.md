# Portfólio — Larissa França

Portfólio pessoal desenvolvido com React, Vite, Tailwind CSS e React Router, com identidade visual em roxo escuro e verde escuro.

## Tecnologias
- React + Vite
- Tailwind CSS 4
- React Router DOM
- Context API
- Lucide React
- API pública do GitHub

## Como executar
1. Instale o Node.js (versão compatível com Vite).
2. Clone ou baixe este repositório.
3. No terminal, dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

4. Abra o endereço local mostrado no terminal.

## Estrutura
- `src/components`: componentes reutilizáveis (Header, Footer, Button, Card e Layout).
- `src/pages`: páginas da aplicação (Início, Projetos e Contato).
- `src/services`: comunicação com APIs.
- `src/contexts`: estado global do tema.
- `src/hooks`: hooks personalizados.

## API
O arquivo `src/services/api.js` consulta os repositórios públicos da conta `larissagsfrancaa` usando a API do GitHub. A seção aparece na página Projetos.

## Tema
O `ThemeContext` controla o tema claro/escuro e salva a escolha no `localStorage`.

## Reflexão
Separar páginas, componentes reutilizáveis e serviços de API torna o projeto mais organizado e fácil de manter. As páginas cuidam da composição de cada tela, enquanto os componentes podem ser reaproveitados em diferentes partes da aplicação. Já os serviços concentram a comunicação com fontes externas, evitando espalhar chamadas de API pela interface. Essa divisão facilita testes, manutenção, colaboração e crescimento do projeto.

## Personalizações pendentes
- Atualizar e-mail e links de redes profissionais na página Contato.
- Adicionar projetos reais e suas descrições.
- Revisar o conteúdo antes da publicação.
