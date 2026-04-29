import pegaArquivo from "./app2.js";
import validaURL from "./httpValidacao.js";
import chalk from "chalk";

const args = process.argv;

function ehUrl(entrada) {
  return entrada.startsWith("http");
}

async function executar() {
  const entrada = args[2];

  if (!entrada) {
    console.log(chalk.yellow("Uso: node cli.js <url ou caminho_do_arquivo>"));
    return;
  }

  let linksParaValidar = [];

  try {
    if (ehUrl(entrada)) {
      // Caso seja uma URL direta, criamos um objeto padronizado
      linksParaValidar = [{ "Link Direto": entrada }];
    } else {
      // Caso seja arquivo, extraímos os links via app2.js
      linksParaValidar = await pegaArquivo(entrada);
    }

    if (linksParaValidar.length === 0) {
      console.log(chalk.red("Nenhum link encontrado para validar."));
      return;
    }

    const resultados = await validaURL(linksParaValidar);

    console.log(chalk.cyan("\n--- Resultado da Validação ---"));
    resultados.forEach(item => {
      // Pega o nome e a URL de dentro do objeto
      const chave = Object.keys(item)[0];
      const url = item[chave];
      const statusFormatado = item.status; // Já vem colorido do httpValidacao.js

      console.log(`${chalk.bold(chave)}: ${url} -> ${statusFormatado}`);
    });

  } catch (erro) {
    console.log(chalk.red("Erro Crítico:"), erro.message);
  }
}

executar();