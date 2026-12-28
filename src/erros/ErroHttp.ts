/**
 * Erro de negócio com código HTTP associado.
 * É lançado pelos serviços e convertido em resposta pelo middleware de erros.
 */
export class ErroHttp extends Error {
  constructor(
    public readonly status: number,
    mensagem: string,
    public readonly detalhes?: string[]
  ) {
    super(mensagem);
    this.name = "ErroHttp";
  }

  static requisicaoInvalida(detalhes: string[]): ErroHttp {
    return new ErroHttp(400, "Dados inválidos.", detalhes);
  }

  static naoEncontrado(mensagem: string): ErroHttp {
    return new ErroHttp(404, mensagem);
  }

  static conflito(mensagem: string): ErroHttp {
    return new ErroHttp(409, mensagem);
  }
}