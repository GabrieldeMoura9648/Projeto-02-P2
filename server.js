import express from 'express';
import fs from 'fs';

const app = express();

// Didática: Lendo o arquivo de configuração e transformando em variável (Requisito do Enunciado)
// Usamos try/catch aqui para evitar que o servidor caia se o arquivo conf.json estiver com erro
let config;
try {
    const configRaw = fs.readFileSync('./conf.json', 'utf-8');
    config = JSON.parse(configRaw);
} catch (erro) {
    console.error("Erro ao carregar conf.json. Verifique se o arquivo existe e é um JSON válido.");
    process.exit(1);
}

// Rota /estoque: Lê o arquivo JSON de produtos e retorna como resposta
app.get('/estoque', (req, res) => {
    try {
        const estoque = fs.readFileSync('./estoque.json', 'utf-8');
        res.status(200).json(JSON.parse(estoque));
    } catch (erro) {
        res.status(500).send("Erro ao ler o arquivo de estoque.");
    }
});

// Rota /log: Lê o arquivo log.txt (gerado pelo script analise.js) e exibe o conteúdo
app.get('/log', (req, res) => {
    const caminhoLog = './arquivos/log.txt';
    if (fs.existsSync(caminhoLog)) {
        const conteudoLog = fs.readFileSync(caminhoLog, 'utf-8');
        res.status(200).send(`<pre>${conteudoLog}</pre>`);
    } else {
        res.status(404).send("Arquivo de log ainda não gerado. Execute 'node analise.js' primeiro.");
    }
});

// Rota /adm: Analisa arquivos e serviços conforme a imagem da lousa
app.get('/adm', (req, res) => {
    // 1. Verificação de Arquivos (Integridade física)
    const arquivosEssenciais = ['cli.js', 'app2.js', 'httpValidacao.js', 'conf.json', 'estoque.json'];
    const integridadeArquivos = arquivosEssenciais.map(arquivo => {
        return {
            item: arquivo,
            status: fs.existsSync(`./${arquivo}`) ? "✔ OK" : "✘ FALTANDO"
        };
    });

    // 2. Verificação de Serviços (Integridade lógica)
    const statusServicos = {
        leitura_configuracao: config ? "✔ Ativo" : "✘ Erro ao carregar",
        banco_dados_json: fs.existsSync('./estoque.json') ? "✔ Conectado" : "✘ Desconectado",
        sistema_logs: fs.existsSync('./arquivos/log.txt') ? "✔ Operacional" : "⚠ Aguardando análise"
    };

    res.status(200).json({
        modulo: "Administração do Sistema",
        analise_arquivos: integridadeArquivos,
        analise_servicos: statusServicos,
        versao_projeto: config.versaoApp || "1.0.0",
        uptime: process.uptime().toFixed(2) + " segundos"
    });
});

// Inicialização do servidor usando a porta definida no conf.json
app.listen(config.porta, () => {
    console.log(`\nServidor rodando em http://localhost:${config.porta}`);
    console.log(`Ambiente: ${config.ambiente}`);
    console.log(`Versão: ${config.versaoApp}`);
});