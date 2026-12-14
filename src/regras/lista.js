// Etapas 2 e 3 (E14 e E15): perguntas para a lista de contatos.
// Nenhuma delas muda a lista que recebe.
//
// Etapa 2 (E14), com export:
//   nomesDosContatos(contatos)       a lista só com os nomes
//   buscarPorId(contatos, id)        o contato daquele id, ou undefined
//   buscarContatos(contatos, termo)  os contatos com o termo no nome ou no telefone
//   ordenarPorNome(contatos)         uma lista nova, em ordem alfabética
//
// Etapa 3 (E15), com export:
//   agruparPorLetra(contatos)            { A: [...], B: [...] }
//   aniversariantesDoMes(contatos, mes)  quem faz aniversário no mês, do dia menor ao maior
//
// O que cada uma recebe e devolve, com exemplos, está no enunciado do Projeto 2.
import { inicial } from './texto.js';

export function nomesDosContatos(contatos) {
  return contatos.map((contato) => contato.nome);
}

export function buscarPorId(contatos, id) {
  return contatos.find((contato) => contato.id === id);
}

export function buscarContatos(contatos, termo) {
  const procurado = termo.trim().toLowerCase();
  return contatos.filter((contato) => {
    const noNome = contato.nome.toLowerCase().includes(procurado);
    const noTelefone = contato.telefone.includes(procurado);
    return noNome || noTelefone;
  });
}

export function ordenarPorNome(contatos) {
  const copia = [...contatos];

  copia.sort((a, b) => a.nome.localeCompare(b.nome));

  return copia;
}

export function agruparPorLetra(contatos) {
  return contatos.reduce((grupos, contato) => {
    const letra = inicial(contato.nome);
    if (grupos[letra] === undefined) {
      grupos[letra] = [];
    }
    grupos[letra].push(contato);
    return grupos;
  }, {});
}

export function aniversariantesDoMes(contatos, mes) {
  return contatos
    .filter((contato) => contato.aniversario !== null)
    .filter((contato) => contato.aniversario.mes === mes)
    .sort((a, b) => a.aniversario.dia - b.aniversario.dia);
}