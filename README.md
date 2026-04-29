# 🔍 Validador de Links e Servidor de Backend - Dev Web III

Este projeto consiste em uma ferramenta de linha de comando (CLI) integrada a um servidor backend, desenvolvida para a disciplina de **Desenvolvimento Web III**. O sistema valida a conectividade de URLs extraídas de arquivos, traduz códigos HTTP para mensagens legíveis e fornece uma interface web para monitoramento.

## 🚀 Funcionalidades

- **CLI (Interface de Linha de Comando)**: Aceita caminhos de arquivos ou URLs diretas como argumentos via `process.argv`.
- **Leitura e Extração**: Processa arquivos Markdown/Texto e utiliza Expressões Regulares (RegEx) para capturar links.
- **Validação de Status HTTP**: 
  - **200**: "Site no ar e operante!" (Verde).
  - **400 / 404**: "Página não encontrada." (Vermelho).
  - **500**: "Erro interno no servidor do site." (Amarelo).
  - **Conexão/DNS**: "Domínio inexistente ou erro de rede." (Vermelho).
- **Servidor Web Express**:
  - **Rota /estoque**: Retorna dados de produtos a partir de um arquivo JSON.
  - **Rota /adm**: Atesta a integridade dos arquivos e rotas do sistema.
  - **Rota /log**: Exibe o histórico de análises salvo em texto.
- **Script de Análise Automatizada**: Verifica a saúde do projeto e salva os resultados automaticamente em um arquivo `log.txt`.

## 📁 Estrutura do Projeto

A aplicação está modularizada conforme os requisitos:

- `app2.js`: Responsável pela extração e processamento de URLs.
- `cli.js`: Ponto de entrada para comandos via terminal.
- `httpValidacao.js`: Realiza requisições (fetch), trata erros com try/catch e traduz status codes.
- `server.js`: Configura as rotas do backend e carrega o arquivo `conf.json`.
- `analise.js`: Script independente para testes de conectividade e geração de logs.
- `conf.json`: Arquivo de configuração com parâmetros dinâmicos do servidor.
- `estoque.json`: Simulação de banco de dados de produtos.

## 🛠️ Tecnologias Utilizadas

- **Node.js**
- **Express**
- **Chalk** (Estilização de cores no terminal)
- **Node-fetch** (Requisições HTTP)

## 📦 Como Utilizar

1. **Instalar dependências**:
   
```bash
   npm install
   ```

2. **Validar via CLI**:
   ```bash
   node cli.js ./arquivos/texto.md validar
   ```

3. **Iniciar Servidor**:
   ```bash
   node server.js
   ```

4. **Executar Análise de Saúde**:
   ```bash
   node analise.js
   ```

---
**Desenvolvido por:** Daniel Felipe Ferreira e Gabriel Moura  
**Disciplina:** Desenvolvimento Web III  
**Professor:** Vinicius Heltai
```