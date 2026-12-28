import { FonteDeDados } from "../config/fonte-de-dados";
import { Especialidade } from "../entidades/Especialidade";
import { Medico } from "../entidades/Medico";
import { ErroHttp } from "../erros/ErroHttp";
import {
  garantirCorpoObjeto,
  lancarSeHouverErros,
  validarCrm,
  validarEmail,
  validarInteiroPositivo,
  validarTextoObrigatorio,
} from "../validacoes/validadores";

export class MedicoServico {
  private get repositorio() {
    return FonteDeDados.getRepository(Medico);
  }

  private get repositorioEspecialidades() {
    return FonteDeDados.getRepository(Especialidade);
  }

  async cadastrar(corpo: unknown): Promise<Medico> {
    const dados = garantirCorpoObjeto(corpo);

    // Valida todos os campos e junta as mensagens de erro
    const erros: string[] = [];
    const nome = validarTextoObrigatorio(dados.nome, "nome", 150, erros);
    const crm = validarCrm(dados.crm, erros);
    const email = validarEmail(dados.email, erros);
    const especialidadeId = validarInteiroPositivo(dados.especialidadeId, "especialidadeId", erros);
    lancarSeHouverErros(erros);

    // A especialidade precisa existir: senão, 404
    const especialidade = await this.repositorioEspecialidades.findOne({
      where: { id: especialidadeId },
    });
    if (!especialidade) {
      throw ErroHttp.naoEncontrado(
        `Especialidade com id ${especialidadeId} não encontrada. Cadastre-a antes de vincular o médico.`
      );
    }

    // CRM repetido: 409
    const crmEmUso = await this.repositorio.exists({ where: { crm } });
    if (crmEmUso) {
      throw ErroHttp.conflito(`Já existe um médico cadastrado com o CRM '${crm}'.`);
    }

    const medico = this.repositorio.create({ nome, crm, email, especialidadeId });
    const salvo = await this.repositorio.save(medico);

    // Busca de novo para devolver o médico já com a especialidade dentro
    return this.buscarPorId(salvo.id);
  }

  async listar(especialidadeId?: number): Promise<Medico[]> {
    return this.repositorio.find({
      where: especialidadeId ? { especialidadeId } : {},
      relations: { especialidade: true },
      order: { nome: "ASC" },
    });
  }

  async buscarPorId(id: number): Promise<Medico> {
    const medico = await this.repositorio.findOne({
      where: { id },
      relations: { especialidade: true },
    });
    if (!medico) {
      throw ErroHttp.naoEncontrado(`Médico com id ${id} não encontrado.`);
    }
    return medico;
  }
}