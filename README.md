# CriptoShark

O CriptoShark é uma plataforma web de monitoramento e análise do mercado de criptomoedas, desenvolvida com o objetivo de centralizar informações financeiras em uma interface intuitiva, moderna e responsiva.

A aplicação permite acompanhar preços, tendências de mercado, variações, gráficos históricos e notícias relacionadas às criptomoedas, além de oferecer um sistema de contas com gerenciamento de ativos favoritos.

O projeto foi desenvolvido com foco na integração entre front-end, back-end, banco de dados e APIs externas, aplicando conceitos de arquitetura de software, organização de código, desempenho e experiência do usuário.

## Acesse o projeto

**[CriptoShark — Plataforma Web](https://criptoshark.netlify.app/)**

CriptoShark — Plataforma Web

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

- Java 17
- Spring Boot
- Spring Web
- Spring Security
- Spring Data MongoDB
- RestClient
- BCrypt
- API REST
- Maven

### Banco de dados

- MongoDB
- MongoDB Atlas

### Integrações externas

- **CoinGecko API:** informações e indicadores do mercado de criptomoedas.
- **Webitcoin RSS:** notícias relacionadas ao mercado de criptomoedas.

### Ferramentas de desenvolvimento e deploy

- Git
- GitHub
- Docker
- Netlify
- Render

## Arquitetura do projeto

O projeto possui uma arquitetura que separa as responsabilidades do front-end e do back-end, facilitando a manutenção, a organização e a evolução da aplicação.

```text
CriptoShark/
│
├── frontend/
│   ├── api/
│   │   └── coin-news.js
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── dev-api.js
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── backend/
│   ├── .mvn/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── br/com/criptoshark/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       ├── service/
│   │   │   │       └── CriptoSharkBackendApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── .env.example
│   ├── .dockerignore
│   ├── .gitattributes
│   ├── .gitignore
│   ├── Dockerfile
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── .gitignore
├── netlify.toml
└── README.md
```

### Comunicação entre os sistemas

O front-end é responsável pela interface e pela interação com o usuário. O back-end concentra as regras de negócio, o gerenciamento de sessões, a persistência de dados e a comunicação com a API da CoinGecko.

```text
Usuário
   │
   ▼
Front-end (React + Tailwind CSS)
   │
   │ Requisições HTTP
   ▼
Back-end (Spring Boot)
   │
   ├── MongoDB Atlas
   │
   └── CoinGecko API
```

## Organização do código

### Front-end

| Diretório | Responsabilidade |
| --- | --- |
| `api` | Integração auxiliar com serviços externos |
| `public` | Arquivos públicos e recursos estáticos |
| `components` | Componentes reutilizáveis da interface |
| `context` | Gerenciamento de estados compartilhados |
| `hooks` | Lógicas reutilizáveis e consultas de dados |
| `pages` | Páginas da aplicação |
| `services` | Comunicação com as APIs |
| `utils` | Funções auxiliares e formatação de dados |

### Back-end

| Diretório | Responsabilidade |
| --- | --- |
| `config` | Configurações e integrações externas |
| `controller` | Disponibilização dos endpoints REST |
| `dto` | Transferência de dados entre camadas |
| `entity` | Representação dos dados persistidos |
| `repository` | Comunicação com o banco de dados |
| `security` | Configurações de segurança |
| `service` | Regras de negócio da aplicação |
| `resources` | Configurações e recursos da aplicação |
| `test` | Testes automatizados |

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
| --- | --- | --- |
| GET | `/api/cg/global` | Dados globais do mercado |
| GET | `/api/cg/search` | Pesquisa de criptomoedas |
| GET | `/api/cg/coins/markets` | Dados de mercado |
| GET | `/api/cg/coins/{id}` | Detalhes de uma criptomoeda |
| GET | `/api/cg/coins/{id}/ohlc` | Dados para gráficos de velas |
| GET | `/api/cg/coins/{id}/market_chart` | Histórico de mercado |

### Autenticação

| Método | Endpoint | Descrição |
| --- | --- | --- |
| POST | `/api/auth/register` | Cadastro de usuário |
| POST | `/api/auth/login` | Autenticação |
| GET | `/api/auth/me` | Consulta da sessão atual |
| POST | `/api/auth/logout` | Encerramento da sessão |

### Favoritos

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/api/favorites` | Listar favoritos |
| PUT | `/api/favorites/{coinId}` | Adicionar favorito |
| DELETE | `/api/favorites/{coinId}` | Remover favorito |

## Como executar o projeto

### Pré-requisitos

Antes de executar a aplicação, é necessário possuir:

- Java JDK 17 ou superior.
- Maven ou Maven Wrapper.
- Node.js em uma versão compatível com o Vite.
- npm.
- MongoDB ou uma conta no MongoDB Atlas.
- Chave de API da CoinGecko.

### Clonando o repositório

```bash
git clone https://github.com/GabrielSilva210/CriptoShark.git
```

Acesse a pasta do projeto:

```bash
cd CriptoShark
```

### Configurando o back-end

Acesse a pasta do back-end:

```bash
cd backend
```

Crie um arquivo `.env` utilizando o arquivo `.env.example` como referência.

Configure as seguintes variáveis de ambiente:

```env
COINGECKO_API_KEY=sua_chave_api
MONGODB_URI=sua_string_de_conexao
```

> **Atenção:** não compartilhe ou versione o arquivo `.env`, pois ele pode conter informações sensíveis, como credenciais de acesso e chaves de API.

Execute o servidor utilizando o Maven:

```bash
mvn spring-boot:run
```

Também é possível utilizar o Maven Wrapper.

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux ou macOS:**

```bash
./mvnw spring-boot:run
```

O back-end estará disponível em:

```text
http://localhost:8080
```

### Configurando o front-end

Em outro terminal, a partir da raiz do projeto, acesse a pasta do front-end:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse no navegador:

```text
http://localhost:5173
```

O ambiente de desenvolvimento deve possuir um proxy configurado para encaminhar as requisições `/api` ao serviço correspondente.

### Gerando a build do front-end

```bash
npm run build
```

Os arquivos de produção serão gerados no diretório `frontend/dist/`.

### Gerando a build do back-end

Na pasta `backend`, execute:

```powershell
.\mvnw.cmd clean package
```

O arquivo JAR será gerado no diretório `backend/target/`.

## Deploy da aplicação

A aplicação utiliza serviços separados para hospedagem do front-end, back-end e banco de dados.

| Serviço | Plataforma |
| --- | --- |
| Front-end | Netlify |
| Back-end | Render |
| Banco de dados | MongoDB Atlas |
| Versionamento | GitHub |

O arquivo `netlify.toml`, localizado na raiz do projeto, é responsável pelas configurações de build e pelo redirecionamento das requisições ao back-end.

A configuração de build do front-end utiliza a seguinte estrutura:

```toml
[build]
  base = "frontend"
  command = "npm run build"
  publish = "dist"
```

O back-end utiliza Docker para auxiliar na padronização do ambiente de execução e no processo de deploy.

As credenciais e chaves de API devem ser configuradas nas variáveis de ambiente dos serviços de hospedagem.

## Evolução do projeto

O desenvolvimento do CriptoShark envolveu a aplicação de conhecimentos adquiridos ao longo da formação acadêmica, buscando aproximar o projeto das práticas utilizadas no desenvolvimento profissional de software.

Inicialmente, o front-end foi desenvolvido utilizando HTML, CSS e JavaScript. Com a evolução dos conhecimentos adquiridos durante a formação, o projeto passou por uma migração para React, Vite e Tailwind CSS.

Essa mudança permitiu trabalhar com uma estrutura baseada em componentes, melhorar a reutilização de código e facilitar a manutenção da interface.

Posteriormente, o projeto passou por uma refatoração estrutural, envolvendo:

- Separação dos diretórios de front-end e back-end.
- Padronização da nomenclatura para CriptoShark.
- Organização dos componentes por responsabilidade.
- Padronização dos packages Java.
- Correção dos caminhos de importação.
- Remoção de arquivos e dependências redundantes.
- Atualização das configurações de build e deploy.
- Melhoria da documentação do projeto.

Além da implementação das funcionalidades, houve uma preocupação com a componentização da interface, separação de responsabilidades, reutilização de código, integração entre sistemas e organização da arquitetura.

### Utilização de inteligência artificial

A inteligência artificial foi utilizada como ferramenta de apoio ao desenvolvimento, auxiliando na identificação de problemas, revisão de código, exploração de soluções e otimização da produtividade.

Sua utilização contribuiu para agilizar etapas do desenvolvimento, explorar alternativas de implementação e apoiar a tomada de decisões técnicas, mantendo o aprendizado e a compreensão das tecnologias como parte do processo.

## Melhorias futuras

- [ ] Implementar a comparação entre criptomoedas.
- [ ] Implementar alertas personalizados de preços.
- [ ] Desenvolver um sistema de gerenciamento de carteira.
- [ ] Adicionar filtros avançados de mercado.
- [ ] Ampliar a cobertura de testes automatizados.
- [ ] Aprimorar a segurança da aplicação.
- [ ] Implementar monitoramento de desempenho e consumo da API.
- [ ] Expandir as fontes de notícias.
- [ ] Melhorar o tratamento de erros e indisponibilidade de serviços externos.

## Objetivos de aprendizado

- Desenvolvimento de aplicações full-stack.
- Criação e consumo de APIs REST.
- Integração com serviços externos.
- Persistência de dados em bancos NoSQL.
- Autenticação e gerenciamento de sessões.
- Arquitetura e organização de software.
- Desenvolvimento de interfaces responsivas.
- Componentização e reutilização de código.
- Otimização de desempenho e gerenciamento de cache.
- Versionamento de código e desenvolvimento colaborativo.
- Configuração de ambientes de produção e deploy.

## Autores

Projeto desenvolvido por:

- **Gabriel Gonçalves**
- **Matheus dos Santos**

---

**CriptoShark** — Projeto acadêmico desenvolvido com foco em tecnologia, mercado financeiro e engenharia de software.
