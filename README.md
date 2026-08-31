# OminiPedia

Este projeto foi desenvolvido como parte do processo seletivo da Fábrica de Software 26.2 do UNIPÊ, com foco na construção de uma aplicação front-end e na adoção de boas práticas de desenvolvimento, buscando um código limpo, organizado e de fácil manutenção.

## Funcionalidades

- Listagem dos heróis de Overwatch.
- Exibição de imagem, nome, função e modos de jogo de cada herói.
- Pesquisa de heróis pelo nome.
- Paginação local com oito heróis por página.
- Página dinâmica com descrição, base de operação, idade e aniversário.
- Interface responsiva para celulares, tablets e computadores.
- Tratamento para informações que não estejam disponíveis.

## Tecnologias

- [Next.js](https://nextjs.org/) — framework utilizado para criar as páginas e rotas da aplicação.
- [TypeScript](https://www.typescriptlang.org/) — tipagem dos dados, propriedades e respostas da API.
- [Tailwind CSS](https://tailwindcss.com/) — estilização e responsividade.
- [shadcn/ui](https://ui.shadcn.com/) — componentes visuais reutilizáveis.
- [Axios](https://axios-http.com/) — comunicação com a API.

## Como executar

### Pré-requisitos

- Node.js
- npm

### Passos

1. Clone o repositório:

```bash
git clone https://github.com/FaelDev-ux/wsFrontend-Fabrica26.2.git
```

2. Entre na pasta do projeto:

```bash
cd wsFrontend-Fabrica26.2
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## API

O projeto utiliza a [OverFast API](https://overfast-api.tekrop.fr/), que fornece dados sobre os heróis de Overwatch.

- `GET /heroes?locale=pt-br`: retorna a lista resumida de heróis.
- `GET /heroes/{heroKey}?locale=pt-br`: retorna os detalhes de um herói específico.

## Estrutura principal

```text
src/
├── app/         # Páginas, rotas e estilos globais
├── components/  # Componentes reutilizáveis e componentes do shadcn/ui
├── lib/         # Funções utilitárias
├── services/    # Funções responsáveis pelas requisições à API
└── types/       # Interfaces e tipos do TypeScript
```

## Scripts disponíveis

```bash
npm run dev      # Inicia o ambiente de desenvolvimento
npm run build    # Gera a versão de produção
npm run start    # Executa a versão de produção
npm run lint     # Analisa o código com ESLint
```
## Demonstração

Acesse o projeto: [OminiPedia](https://ws-frontend-fabrica26-2-puce.vercel.app/)