// npm run agenda: mostra a agenda no terminal.
import { contatos } from '../data/contatos.js';
import { descreverContato, formatarAniversario } from '../regras/contato.js';
import { buscarContatos, ordenarPorNome, agruparPorLetra, nomesDosContatos } from '../regras/lista.js';

let termo = '';
if (process.argv[2]) {
  termo = process.argv[2];
}
const encontrados = ordenarPorNome(buscarContatos(contatos, termo));

console.log(`Agenda: ${contatos.length} contatos`);
console.log(`Encontrados: ${encontrados.length}`);

for (const contato of encontrados) {
  console.log(`${contato.nome}, aniversário ${formatarAniversario(contato)}`);
}

console.log('');
const porLetra = agruparPorLetra(encontrados);
for (const [letra, daLetra] of Object.entries(porLetra)) {
  console.log(`${letra}: ${nomesDosContatos(daLetra).join(', ')}`);
}