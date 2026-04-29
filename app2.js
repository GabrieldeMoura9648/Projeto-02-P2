import fs from 'fs';

// Didática: RegEx melhorada para capturar o [nome](url) separadamente
function extraiLinks(texto) {
  const regex = /\[([^\]]*)\]\((https?:\/\/[^$#\s].[^\s]*)\)/gm;
  const capturas = [...texto.matchAll(regex)];
  
  if (capturas.length === 0) return [];

  // Retorna um objeto com {nome: url} para facilitar a leitura
  return capturas.map(captura => ({ [captura[1]]: captura[2] }));
}

async function pegaArquivo(caminhoDoArquivo) {
  try {
    const texto = await fs.promises.readFile(caminhoDoArquivo, 'utf-8');
    return extraiLinks(texto);
  } catch (erro) {
    throw new Error("Erro ao ler o arquivo ou caminho inexistente.");
  }
}

export default pegaArquivo;