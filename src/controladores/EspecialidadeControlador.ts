import { Request, Response } from "express";
import { EspecialidadeServico } from "../servicos/EspecialidadeServico";
import { converterId } from "../validacoes/validadores";

const servico = new EspecialidadeServico();

export class EspecialidadeControlador {
  static async cadastrar(req: Request, res: Response): Promise<void> {
    const especialidade = await servico.cadastrar(req.body);
    res.status(201).json(especialidade);
  }

  static async listar(_req: Request, res: Response): Promise<void> {
    const especialidades = await servico.listar();
    res.status(200).json(especialidades);
  }

  static async buscarPorId(req: Request, res: Response): Promise<void> {
    const id = converterId(String(req.params.id));
    const especialidade = await servico.buscarPorId(id);
    res.status(200).json(especialidade);
  }
}