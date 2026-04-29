import chalk from 'chalk';
import fetch from 'node-fetch'; 

function traduzirStatus(status) {
    switch (status) {
        case 200:
            return chalk.green("Site no ar e operante!");
        case 400:
        case 404:
            return chalk.red("Página não encontrada.");
        case 500:
            return chalk.yellow("Erro interno no servidor do site.");
        default:
            return chalk.white(`Status desconhecido: ${status}`);
    }
}

function manejarErros(erro) {
    if (erro.code === 'ENOTFOUND' || erro.code === 'ECONNREFUSED') {
        return chalk.red("Domínio inexistente ou erro de rede.");
    }
    return chalk.red("Ocorreu um erro: " + erro.message);
}

async function checaStatus(listaURLs) {
    const arrStatus = await Promise.all(
        listaURLs.map(async (url) => {
            try {
                const response = await fetch(url);
                const mensagem = traduzirStatus(response.status);
                return `${response.status} - ${mensagem}`;
            } catch (erro) {
                return manejarErros(erro);
            }
        })
    );
    return arrStatus;
}

export default async function validarURLs(listaDeLinks) {
    const links = listaDeLinks.map((objetoLink) => Object.values(objetoLink).join());
    const status = await checaStatus(links);
    
    return listaDeLinks.map((objeto, indice) => ({
        ...objeto,
        status: status[indice]
    }));
}