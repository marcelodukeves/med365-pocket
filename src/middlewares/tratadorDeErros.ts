import { NextFunction, Request, Response } from "express";
import { ErroHttp } from "../erros/ErroHttp";

/** Responde 404 em JSON para rotas que não existem. */
export function rotaNaoEncontrada(req: Request, res: Response): void {
  res.status(404).json({
    mensagem: `Rota ${req.method} ${req.originalUrl} não encontrada.`,
  });
}

/** Converte qualquer erro lançado na API em uma resposta JSON padronizada. */
export function tratadorDeErros(
  erro: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Erros previstos pela aplicação (400, 404, 409...)
  if (erro instanceof ErroHttp) {
    res.status(erro.status).json({
      mensagem: erro.message,
      detalhes: erro.detalhes,
    });
    return;
  }

  // JSON malformado enviado pelo cliente
  if ((erro as { type?: string })?.type === "entity.parse.failed") {
    res.status(400).json({ mensagem: "JSON inválido no corpo da requisição." });
    return;
  }

  // Violação de unicidade no PostgreSQL (duas requisições ao mesmo tempo)
  const codigoPg = (erro as { driverError?: { code?: string } })?.driverError?.code;
  if (codigoPg === "23505") {
    res.status(409).json({ mensagem: "Registro duplicado." });
    return;
  }

  // Qualquer outro erro é inesperado: registra no servidor, sem expor detalhes
  console.error("Erro inesperado:", erro);
  res.status(500).json({ mensagem: "Erro interno do servidor." });
}