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

## Status

**Em desenvolvimento — Sprint 01: Preparação do ambiente.**

## Objetivo educacional

Este projeto tem finalidade educacional e busca desenvolver conhecimentos práticos em DevOps, infraestrutura, automação, cloud computing e observabilidade.

---

Desenvolvido como laboratório prático de estudos DevOps.