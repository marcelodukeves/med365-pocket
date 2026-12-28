import { ErroHttp } from "../erros/ErroHttp";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_CRM = /^\d{4,10}\/[A-Z]{2}$/;

export type CorpoRequisicao = Record<string, unknown>;

/** Garante que o corpo da requisição é um objeto JSON (e não vazio, lista ou texto). */
export function garantirCorpoObjeto(corpo: unknown): CorpoRequisicao {
  if (corpo === null || typeof corpo !== "object" || Array.isArray(corpo)) {
    throw ErroHttp.requisicaoInvalida(["O corpo da requisição deve ser um objeto JSON."]);
  }
  return corpo as CorpoRequisicao;
}

/** Texto obrigatório: não pode faltar, estar vazio nem passar do tamanho máximo. */
export function validarTextoObrigatorio(
  valor: unknown,
  campo: string,
  tamanhoMaximo: number,
  erros: string[]
): string {
  if (typeof valor !== "string" || valor.trim() === "") {
    erros.push(`O campo '${campo}' é obrigatório.`);
    return "";
  }
  const texto = valor.trim();
  if (texto.length > tamanhoMaximo) {
    erros.push(`O campo '${campo}' deve ter no máximo ${tamanhoMaximo} caracteres.`);
  }
  return texto;
}

/** Texto opcional: pode faltar (vira null), mas se vier precisa ser válido. */
export function validarTextoOpcional(
  valor: unknown,
  campo: string,
  tamanhoMaximo: number,
  erros: string[]
): string | null {
  if (valor === undefined || valor === null || valor === "") return null;
  if (typeof valor !== "string") {
    erros.push(`O campo '${campo}' deve ser um texto.`);
    return null;
  }
  const texto = valor.trim();
  if (texto.length > tamanhoMaximo) {
    erros.push(`O campo '${campo}' deve ter no máximo ${tamanhoMaximo} caracteres.`);
  }
  return texto === "" ? null : texto;
}

/** E-mail obrigatório e com formato válido. Devolve em minúsculas. */
export function validarEmail(valor: unknown, erros: string[]): string {
  const email = validarTextoObrigatorio(valor, "email", 150, erros);
  if (email !== "" && !REGEX_EMAIL.test(email)) {
    erros.push("O campo 'email' possui formato inválido.");
  }
  return email.toLowerCase();
}

/** CRM obrigatório no formato número/UF, por exemplo 123456/SC. Devolve em maiúsculas. */
export function validarCrm(valor: unknown, erros: string[]): string {
  const crm = validarTextoObrigatorio(valor, "crm", 20, erros).toUpperCase();
  if (crm !== "" && !REGEX_CRM.test(crm)) {
    erros.push("O campo 'crm' deve seguir o formato 123456/SC (número/UF).");
  }
  return crm;
}

/** Número inteiro positivo obrigatório, usado para o id da especialidade. */
export function validarInteiroPositivo(valor: unknown, campo: string, erros: string[]): number {
  if (typeof valor !== "number" || !Number.isInteger(valor) || valor <= 0) {
    erros.push(`O campo '${campo}' é obrigatório e deve ser um número inteiro positivo.`);
    return 0;
  }
  return valor;
}

/** Converte o parâmetro da URL (texto) em id numérico válido. Ex.: /medicos/abc dá 400. */
export function converterId(valor: string, nomeParametro = "id"): number {
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw ErroHttp.requisicaoInvalida([
      `O parâmetro '${nomeParametro}' deve ser um número inteiro positivo.`,
    ]);
  }
  return numero;
}

/** Se a lista de erros não estiver vazia, interrompe com 400 listando todos. */
export function lancarSeHouverErros(erros: string[]): void {
  if (erros.length > 0) throw ErroHttp.requisicaoInvalida(erros);
}