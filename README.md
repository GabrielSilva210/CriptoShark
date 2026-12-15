# CriptoShark

O CriptoShark é uma plataforma web de monitoramento e análise do mercado de criptomoedas, desenvolvida com o objetivo de centralizar informações financeiras em uma interface intuitiva, moderna e responsiva.

A aplicação permite acompanhar preços, tendências de mercado, variações, gráficos históricos e notícias relacionadas às criptomoedas, além de oferecer um sistema de contas com gerenciamento de ativos favoritos.

O projeto foi desenvolvido com foco na integração entre front-end, back-end, banco de dados e APIs externas, aplicando conceitos de arquitetura de software, organização de código, desempenho e experiência do usuário.

## Acesse o projeto

[CriptoShark — Plataforma Web](https://criptoshark.netlify.app)

## Funcionalidades

- Dashboard com indicadores do mercado de criptomoedas.
- Pesquisa de criptomoedas por nome ou símbolo.
- Listagem das principais criptomoedas do mercado.
- Visualização detalhada de cada ativo.
- Gráficos de preços e desempenho histórico.
- Gráficos de velas (Candlestick).
- Indicadores de capitalização, volume e dominância de mercado.
- Notícias relacionadas às criptomoedas.
- Cadastro e login de usuários.
- Gerenciamento de criptomoedas favoritas.
- Alternância entre tema claro e escuro.
- Persistência da preferência de tema.
- Interface responsiva para computadores e dispositivos móveis.
- Cache de requisições e tratamento de limites da API externa.

## Tecnologias utilizadas

### Front-end

- React
- Vite
- JavaScript
- Tailwind CSS
- HTML5
- CSS3
- Fetch API
- React Hooks
- Context API

### Back-end

- Java
- Spring Boot
- Spring Web
- Spring Security
- Spring Data MongoDB
- RestClient
- BCrypt
- API REST

### Banco de dados

- MongoDB

### Integrações externas

- CoinGecko API — informações e indicadores do mercado de criptomoedas.
- Webitcoin RSS — notícias relacionadas ao mercado de criptomoedas.

### Ferramentas de desenvolvimento

- Git
- GitHub
- Netlify
- Render

## Arquitetura do projeto

O projeto possui uma arquitetura que separa as responsabilidades do front-end e do back-end, facilitando a manutenção, a organização e a evolução da aplicação.

```text
CriptoShark/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
└── backend/
    └── src/
        ├── main/
        │   ├── java/
        │   │   └── br/com/criptodash/
        │   │       ├── config/
        │   │       ├── controller/
        │   │       ├── dto/
        │   │       ├── entity/
        │   │       ├── repository/
        │   │       ├── security/
        │   │       └── service/
        │   └── resources/
        │       └── application.properties
        └── test/
```

### Comunicação entre os sistemas

```mermaid
flowchart LR
    U[Usuário] --> F[React + Tailwind CSS]
    F <-->|API REST| B[Spring Boot]
    B <-->|Persistência| M[(MongoDB)]
    B <-->|Dados de mercado| C[CoinGecko API]
    F <-->|Notícias| N[Serviço RSS]
    N --> W[Webitcoin]
```

O front-end é responsável pela interface e pela interação com o usuário. O back-end concentra as regras de negócio, o gerenciamento de sessões, a persistência de dados e a comunicação com a API da CoinGecko.

## Organização do código

### Front-end

| Diretório | Responsabilidade |
|---|---|
| components | Componentes reutilizáveis da interface |
| context | Gerenciamento de estados compartilhados |
| hooks | Lógicas reutilizáveis e consultas de dados |
| pages | Páginas da aplicação |
| services | Comunicação com as APIs |
| utils | Funções auxiliares e formatação de dados |

### Back-end

| Diretório | Responsabilidade |
|---|---|
| config | Configurações e integrações externas |
| controller | Disponibilização dos endpoints REST |
| dto | Transferência de dados entre camadas |
| entity | Representação dos dados persistidos |
| repository | Comunicação com o banco de dados |
| security | Configurações de segurança |
| service | Regras de negócio da aplicação |

## Desempenho e gerenciamento de requisições

Durante o desenvolvimento, um dos principais desafios encontrados foi o limite de requisições da API da CoinGecko.

Para reduzir chamadas desnecessárias e melhorar o desempenho da aplicação, foram implementadas as seguintes estratégias:

- Cache em memória no front-end e no back-end.
- Reutilização de respostas de requisições anteriores.
- Tempo de expiração do cache de acordo com o endpoint.
- Agrupamento de consultas de múltiplas criptomoedas.
- Tratamento de respostas HTTP 429 (Too Many Requests).
- Bloqueio temporário de novas consultas externas após atingir o limite da API.
- Carregamento de informações conforme a necessidade da interface.

Essas implementações permitem reduzir o consumo da API externa e melhorar o tempo de resposta da aplicação.

## Autenticação e gerenciamento de usuários

O sistema de autenticação foi desenvolvido utilizando Spring Boot, Spring Security e MongoDB.

A aplicação conta com:

- Cadastro de usuários.
- Validação de credenciais.
- Verificação de e-mails duplicados.
- Validação de tamanho mínimo de senha.
- Armazenamento de senhas utilizando hash BCrypt.
- Autenticação baseada em sessões HTTP.
- Encerramento de sessões.
- Associação de criptomoedas favoritas à conta do usuário.

As configurações de segurança continuam sujeitas a melhorias para uma utilização em ambiente de produção.

## Endpoints da API

### Mercado de criptomoedas

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/cg/global` | Dados globais do mercado |
| GET | `/api/cg/search` | Pesquisa de criptomoedas |
| GET | `/api/cg/coins/markets` | Dados de mercado |
| GET | `/api/cg/coins/{id}` | Detalhes de uma criptomoeda |
| GET | `/api/cg/coins/{id}/ohlc` | Dados para gráficos de velas |
| GET | `/api/cg/coins/{id}/market_chart` | Histórico de mercado |

### Autenticação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Cadastro de usuário |
| POST | `/api/auth/login` | Autenticação |
| GET | `/api/auth/me` | Consulta da sessão atual |
| POST | `/api/auth/logout` | Encerramento da sessão |

### Favoritos

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/favorites` | Listar favoritos |
| PUT | `/api/favorites/{coinId}` | Adicionar favorito |
| DELETE | `/api/favorites/{coinId}` | Remover favorito |

## Como executar o projeto

### Pré-requisitos

- Java JDK
- Maven
- Node.js
- npm
- MongoDB
- Chave de API da CoinGecko

### Configurando o back-end

Na pasta do back-end, crie um arquivo `.env` com as seguintes variáveis:

```env
COINGECKO_API_KEY=sua_chave_api
MONGODB_URI=sua_string_de_conexao
```

Não compartilhe ou versione o arquivo `.env`, pois ele pode conter informações sensíveis.

Execute o servidor:

```bash
mvn spring-boot:run
```

O back-end estará disponível em:

```text
http://localhost:8080
```

### Configurando o front-end

Na pasta do front-end, instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse:

```text
http://localhost:5173
```

O ambiente de desenvolvimento deve possuir um proxy configurado para encaminhar as requisições `/api` ao serviço correspondente.

## Evolução do projeto

O desenvolvimento do CriptoShark envolveu a aplicação de conhecimentos adquiridos ao longo da formação acadêmica, buscando aproximar o projeto das práticas utilizadas no desenvolvimento profissional de software.

Além da implementação das funcionalidades, houve uma preocupação com a componentização da interface, separação de responsabilidades, reutilização de código, integração entre sistemas e organização da arquitetura.

A inteligência artificial também foi utilizada como ferramenta de apoio ao desenvolvimento, auxiliando na identificação de problemas, revisão de código, exploração de soluções e otimização da produtividade.

## Melhorias futuras

- [ ] Implementar a comparação entre criptomoedas.
- [ ] Implementar alertas personalizados de preços.
- [ ] Desenvolver um sistema de gerenciamento de carteira.
- [ ] Adicionar filtros avançados de mercado.
- [ ] Ampliar a cobertura de testes automatizados.
- [ ] Aprimorar a segurança da aplicação.
- [ ] Implementar monitoramento de desempenho e consumo da API.
- [ ] Expandir as fontes de notícias.

## Objetivos de aprendizado

- Desenvolvimento de aplicações full-stack.
- Criação e consumo de APIs REST.
- Integração com serviços externos.
- Persistência de dados em bancos NoSQL.
- Autenticação e gerenciamento de sessões.
- Arquitetura e organização de software.
- Desenvolvimento de interfaces responsivas.
- Otimização de desempenho e gerenciamento de cache.
- Versionamento de código e desenvolvimento colaborativo.

## Autores

Projeto desenvolvido por:

- **Gabriel Gonçalves**
- **Matheus dos Santos**

---

CriptoShark — Projeto acadêmico desenvolvido com foco em tecnologia, mercado financeiro e engenharia de software.
