# DevOps Task Manager

> Projeto prático de aprendizado DevOps, com foco em containerização, automação de infraestrutura, CI/CD, cloud e observabilidade.

## Sobre o projeto

O DevOps Task Manager é uma aplicação de gerenciamento de tarefas que será utilizada como laboratório prático para aprender e aplicar conceitos e ferramentas do ecossistema DevOps.

O objetivo é construir uma aplicação simples e evoluí-la gradualmente, implementando práticas utilizadas em ambientes profissionais de desenvolvimento e produção.

O projeto está sendo desenvolvido em etapas, começando pela preparação do ambiente e implementação da aplicação, avançando posteriormente para infraestrutura, automação e monitoramento.

## Objetivos

- Desenvolver uma API REST para gerenciamento de tarefas.
- Containerizar a aplicação utilizando Docker.
- Orquestrar serviços com Docker Compose.
- Configurar um servidor Linux.
- Implementar proxy reverso com Nginx.
- Automatizar testes e publicação de imagens utilizando GitHub Actions.
- Publicar imagens Docker no Docker Hub.
- Provisionar infraestrutura utilizando Terraform.
- Hospedar a aplicação na AWS.
- Implementar monitoramento com Prometheus e Grafana.

## Tecnologias

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução |
| Express | Desenvolvimento da API |
| PostgreSQL | Banco de dados |
| Docker | Containerização |
| Docker Compose | Orquestração de containers |
| Linux | Administração de servidores |
| Nginx | Proxy reverso |
| Git e GitHub | Versionamento |
| GitHub Actions | Automação CI/CD |
| Docker Hub | Registro de imagens |
| AWS | Infraestrutura em nuvem |
| Terraform | Infrastructure as Code |
| Prometheus | Coleta de métricas |
| Grafana | Visualização de métricas |

## Estrutura do projeto

```text
devops-task-manager/
├── app/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── database/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── terraform/
│   └── monitoring/
│
├── docs/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── LICENSE
└── README.md
```

## Funcionalidades da API

A aplicação permite:

- Cadastrar tarefas.
- Listar tarefas cadastradas.
- Atualizar o status de conclusão.
- Excluir tarefas.
- Verificar a saúde da API e a conexão com o banco de dados.

## Infraestrutura

A arquitetura está sendo construída gradualmente:

1. Ambiente local com Docker e Docker Compose.
2. Servidor Linux com Nginx.
3. Pipeline CI com GitHub Actions.
4. Build e publicação de imagens no Docker Hub.
5. Hospedagem na AWS.
6. Provisionamento com Terraform.
7. Monitoramento com Prometheus e Grafana.

## Como executar o projeto com Docker Compose

### Pré-requisitos

- Docker Engine
- Docker Compose v2

### 1. Clonar o repositório

```bash
git clone https://github.com/andrelucca99/devops-task-manager.git
cd devops-task-manager
```

### 2. Construir e iniciar os containers

```bash
docker compose up -d --build
```

Esse comando constrói a imagem da API e inicia os serviços da aplicação e do PostgreSQL.

### 3. Verificar os containers

```bash
docker compose ps
```

Os serviços devem apresentar os seguintes estados:

- API: `Up`
- PostgreSQL: `Up (healthy)`
- Nginx: `Up`

### 4. Acessar a API

A aplicação estará disponível através do Nginx:

```text
http://localhost/
```

Verificar o funcionamento:

```bash
curl http://localhost/
```

Verificar a conexão com o banco de dados:

```bash
curl http://localhost/health
```

### 5. Executar os testes automatizados localmente

```bash
cd app
npm install
npm test
```

### 6. Encerrar os containers

```bash
docker compose down
```

Para iniciar novamente:

```bash
docker compose up -d
```

### Persistência dos dados

O PostgreSQL utiliza um volume Docker nomeado (`postgres_data`) para persistir os dados, mesmo quando os containers são reiniciados ou removidos com `docker compose down`.

**Atenção:** para remover também os dados persistidos, seria necessário executar:

```bash
docker compose down -v
```

Esse comando apaga o volume do banco de dados.

## Nginx — Reverse Proxy

O projeto utiliza o Nginx como Reverse Proxy para receber as requisições HTTP e encaminhá-las para a API Node.js.

### Arquitetura

```text
Cliente
   |
   v
Nginx (porta 80)
   |
   v
API Node.js (porta 3000)
   |
   v
PostgreSQL (porta 5432)
```

### Configuração

O Nginx é executado em um container Docker próprio e utiliza o arquivo `infrastructure/nginx/nginx.conf` para configurar o encaminhamento das requisições.

A configuração utiliza:

- Porta 80 para receber requisições HTTP.
- `proxy_pass` para encaminhar as requisições ao serviço `api`.
- Cabeçalhos HTTP para preservar informações da requisição original.

### Acessar a aplicação

Com os containers em execução, a API pode ser acessada através do Nginx:

```text
http://localhost/
```

### Testar o Reverse Proxy

Rota principal:

```bash
curl http://localhost/
```

Health check:

```bash
curl http://localhost/health
```

Listagem de tarefas:

```bash
curl http://localhost/tasks
```

Todas as requisições são recebidas pelo Nginx na porta 80 e encaminhadas internamente para a API Node.js na porta 3000.

## CI/CD — GitHub Actions

O projeto utiliza GitHub Actions para automatizar a validação do código e a publicação das imagens Docker.

O workflow está localizado em:

```text
.github/workflows/ci.yml
```

O pipeline é acionado automaticamente em:

- Push na branch `main`.
- Pull Requests direcionados à branch `main`.

### Pipeline de integração contínua (CI)

O job `test` executa as seguintes etapas:

1. Checkout do repositório.
2. Configuração do Node.js 26.
3. Inicialização de um serviço PostgreSQL 16.
4. Instalação das dependências com `npm ci`.
5. Inicialização do schema do banco de dados.
6. Execução dos testes automatizados com `npm test`.

O PostgreSQL é disponibilizado como um serviço durante a execução do workflow, permitindo que os testes de integração sejam executados em um ambiente independente do computador local.

### Publicação de imagens Docker (CD)

Após a aprovação do job de testes, o job `publish` realiza automaticamente:

1. Checkout do código.
2. Autenticação no Docker Hub.
3. Build da imagem Docker utilizando `app/Dockerfile`.
4. Publicação da imagem no Docker Hub.

A publicação ocorre somente em eventos de push na branch `main`, e depende da conclusão bem-sucedida do job `test`.

### GitHub Secrets

Para autenticar no Docker Hub sem expor credenciais no código, foram configuradas as seguintes secrets no repositório:

| Secret | Finalidade |
|---|---|
| `DOCKERHUB_USERNAME` | Usuário do Docker Hub |
| `DOCKERHUB_TOKEN` | Access Token com permissão de leitura e escrita |

As credenciais são acessadas pelo workflow através de `secrets`, sem armazenar os valores diretamente no arquivo YAML.

### Docker Hub

As imagens são publicadas no repositório:

```text
ragnaldor2d2/devops-task-manager-api
```

São geradas duas tags a cada publicação:

| Tag | Finalidade |
|---|---|
| `latest` | Identifica a versão mais recente publicada |
| Hash do commit | Identifica a versão específica do código utilizada no build |

### Baixar a imagem publicada

```bash
docker pull ragnaldor2d2/devops-task-manager-api:latest
```

Para visualizar as imagens disponíveis localmente:

```bash
docker images
```

A imagem também pode ser executada individualmente para validar a inicialização da API:

```bash
docker run -d \
  --name devops-api-test \
  -p 3001:3000 \
  ragnaldor2d2/devops-task-manager-api:latest
```

Teste a rota principal:

```bash
curl http://localhost:3001/
```

Resposta esperada:

```json
{
  "message": "DevOps Task Manager API"
}
```

Essa execução isolada valida a imagem e a inicialização da API. Para utilizar as funcionalidades que dependem do banco de dados, é necessário disponibilizar também o PostgreSQL e configurar a conexão.

## Desenvolvimento

O projeto será desenvolvido em etapas, com atividades, critérios de aceite e documentação técnica.

Cada etapa será validada antes do início da seguinte.

## Objetivo educacional

Este projeto tem finalidade educacional e busca desenvolver conhecimentos práticos em DevOps, infraestrutura, automação, cloud computing e observabilidade.

---

Desenvolvido como laboratório prático de estudos DevOps.