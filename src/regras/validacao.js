// Etapa 4 (E16): conferir os dados do formulário antes de salvar.
//
// Aqui entra, com export default:
//   validarContato(dados)   a lista dos problemas; lista vazia quando está tudo certo
//
// O que ela recebe e devolve, com exemplos, está no enunciado do Projeto 2.
import { soDigitos } from './texto.js';
import { NOMES_DOS_GRUPOS } from './grupos.js';

export default function validarContato(dados) {
  const erros = [];

  if (dados.nome.trim() === '') {
    erros.push('Informe o nome');
  }

  const digitos = soDigitos(dados.telefone).length;

  if (digitos !== 10 && digitos !== 11) {
    erros.push('O telefone precisa de 10 ou 11 dígitos, com o DDD');
  }

  if (dados.email !== '') {
    if (!dados.email.includes('@') || !dados.email.includes('.')) {
      erros.push('E-mail inválido');
    }
  }

  const gruposValidos = Object.keys(NOMES_DOS_GRUPOS);

  if (!gruposValidos.includes(dados.grupo)) {
    erros.push('Escolha família, amigos ou trabalho');
  }

  return erros;
}