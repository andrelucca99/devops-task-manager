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
- Automatizar testes e deploy utilizando GitHub Actions.
- Provisionar infraestrutura utilizando Terraform.
- Hospedar a aplicação na AWS.
- Implementar monitoramento com Prometheus e Grafana.

## Tecnologias planejadas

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
│   └── tests/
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
│
├── .gitignore
├── LICENSE
└── README.md
```

## Funcionalidades planejadas

A aplicação permitirá:

- Cadastrar tarefas.
- Listar tarefas cadastradas.
- Atualizar o status de conclusão.
- Excluir tarefas.
- Verificar a saúde da API.

## Infraestrutura planejada

A arquitetura será construída gradualmente:

1. Ambiente local com Docker e Docker Compose.
2. Servidor Linux com Nginx.
3. Pipeline CI/CD com GitHub Actions.
4. Publicação de imagens no Docker Hub.
5. Hospedagem na AWS.
6. Provisionamento com Terraform.
7. Monitoramento com Prometheus e Grafana.

## Desenvolvimento

O projeto será desenvolvido em etapas, com atividades, critérios de aceite e documentação técnica.

Cada etapa será validada antes do início da seguinte.

## Como executar o projeto com Docker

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

### 4. Acessar a API

A API estará disponível em:

```text
http://localhost:3000
```

Verificar o funcionamento:

```bash
curl http://localhost:3000/
```

Verificar a conexão com o banco de dados:

```bash
curl http://localhost:3000/health
```

### 5. Executar os testes automatizados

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

## Objetivo educacional

Este projeto tem finalidade educacional e busca desenvolver conhecimentos práticos em DevOps, infraestrutura, automação, cloud computing e observabilidade.

---

Desenvolvido como laboratório prático de estudos DevOps.