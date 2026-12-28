import { Request, Response } from "express";
import { MedicoServico } from "../servicos/MedicoServico";
import { converterId } from "../validacoes/validadores";

const servico = new MedicoServico();

export class MedicoControlador {
  static async cadastrar(req: Request, res: Response): Promise<void> {
    const medico = await servico.cadastrar(req.body);
    res.status(201).json(medico);
  }

  static async listar(req: Request, res: Response): Promise<void> {
    // Filtro opcional: /medicos?especialidadeId=1
    const filtro = req.query.especialidadeId;
    const especialidadeId =
      typeof filtro === "string" ? converterId(filtro, "especialidadeId") : undefined;

    const medicos = await servico.listar(especialidadeId);
    res.status(200).json(medicos);
  }

  static async buscarPorId(req: Request, res: Response): Promise<void> {
    const id = converterId(String(req.params.id));
    const medico = await servico.buscarPorId(id);
    res.status(200).json(medico);
  }
}