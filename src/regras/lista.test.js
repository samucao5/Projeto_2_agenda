import { contatos } from '../data/contatos.js';
import { nomesDosContatos, buscarPorId, buscarContatos, ordenarPorNome, agruparPorLetra, aniversariantesDoMes } from './lista.js';

test('nomesDosContatos devolve os 15 nomes, na ordem da lista', () => {
  const nomes = nomesDosContatos(contatos);
  expect(nomes.length).toBe(15);
  expect(nomes[0]).toBe('Mariana Souza');
});

test('nomesDosContatos de uma lista com dois contatos', () => {
  expect(nomesDosContatos([contatos[0], contatos[1]])).toEqual(['Mariana Souza', 'Bruno Carvalho']);
});

test('buscarPorId acha o Álvaro, de id 4', () => {
  expect(buscarPorId(contatos, 4).nome).toBe('Álvaro Mendes');
});

test('buscarPorId de um id que não existe: undefined', () => {
  expect(buscarPorId(contatos, 99)).toBe(undefined);
});

const ids = (lista) => lista.map((contato) => contato.id);

test.each([
  ['ana', [1, 5, 7]],
  ['MAR', [1, 3, 15]],
  ['9876', [1, 10, 11]],
  ['zé', []],
])('buscarContatos com "%s"', (termo, esperado) => {
  expect(ids(buscarContatos(contatos, termo))).toEqual(esperado);
});

test('buscarContatos com termo vazio devolve todos', () => {
  expect(buscarContatos(contatos, '   ').length).toBe(15);
});

test('ordena os contatos por nome', () => {
  const nomes = nomesDosContatos(ordenarPorNome(contatos));

  expect(nomes[0]).toBe('Álvaro Mendes');
  expect(nomes[nomes.length - 1]).toBe('Rafael Gomes');
});

test('ordenarPorNome não modifica a lista original', () => {
  ordenarPorNome(contatos);

  expect(contatos[0].nome).toBe('Mariana Souza');
});

test('agruparPorLetra: as 12 letras, em ordem, com a lista ordenada', () => {
  const grupos = agruparPorLetra(ordenarPorNome(contatos));
  expect(Object.keys(grupos).join('')).toBe('ABCDEFGHJMPR');
});

test('agruparPorLetra: Álvaro e Ana juntos no A', () => {
  const grupos = agruparPorLetra(ordenarPorNome(contatos));
  expect(nomesDosContatos(grupos.A)).toEqual(['Álvaro Mendes', 'Ana Beatriz Costa']);
});

test('aniversariantes de outubro', () => {
  expect(nomesDosContatos(aniversariantesDoMes(contatos, 10))).toEqual([
    'Juliana Ribeiro',
    'Mariana Souza'
  ]);
});

test('aniversariantes de março', () => {
  expect(nomesDosContatos(aniversariantesDoMes(contatos, 3))).toEqual([
    'Fernanda Lima',
    'Bruno Carvalho'
  ]);
});

test('contato sem aniversário não aparece', () => {
  expect(aniversariantesDoMes([contatos[10]], 10)).toEqual([]);
});