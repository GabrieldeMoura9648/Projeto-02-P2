import fs from 'fs';
import fetch from 'node-fetch';
import chalk from 'chalk';

// Didática: Função para verificar se os arquivos essenciais existem no disco
function verificarArquivos() {
    const arquivos = ['cli.js', 'app2.js', 'httpValidacao.js', 'server.js', 'conf.json', 'estoque.json'];
    return arquivos.map(arq => ({
        arquivo: arq,
        status: fs.existsSync(`./${arq}`) ? 'OK' : 'FALTANDO'
    }));
}

async function realizarAnalise() {
    const timestamp = new Date().toLocaleString();
    let relatorio = `--- RELATÓRIO DE SAÚDE DO PROJETO: ${timestamp} ---\n\n`;

    // 1. Checagem de Arquivos
    relatorio += "[Integridade de Arquivos]\n";
    const statusArquivos = verificarArquivos();
    statusArquivos.forEach(item => {
        relatorio += `${item.arquivo}: ${item.status}\n`;
    });

    // 2. Checagem de Conectividade das Rotas
    relatorio += "\n[Teste de Rotas HTTP]\n";
    const rotasParaTestar = [
        'http://localhost:3000/estoque',
        'http://localhost:3000/adm'
    ];

    for (const url of rotasParaTestar) {
        try {
            const res = await fetch(url);
            relatorio += `${url} -> Status: ${res.status} (Operante)\n`;
        } catch (erro) {
            relatorio += `${url} -> Erro: Servidor Offline ou Rota Inacessível\n`;
        }
    }

    // Didática: Garante que a pasta /arquivos existe antes de salvar o log
    if (!fs.existsSync('./arquivos')) {
        fs.mkdirSync('./arquivos');
    }

    // Grava o resultado no log.txt (Requisito do Enunciado)
    fs.writeFileSync('./arquivos/log.txt', relatorio);
    console.log(chalk.green.bold("\nAnálise finalizada com sucesso!"));
    console.log(chalk.blue("Resultado salvo em: ./arquivos/log.txt"));
}

realizarAnalise();