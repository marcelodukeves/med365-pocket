import { FonteDeDados } from "../config/fonte-de-dados";
import { Especialidade } from "../entidades/Especialidade";
import { ErroHttp } from "../erros/ErroHttp";
import {
  garantirCorpoObjeto,
  lancarSeHouverErros,
  validarTextoObrigatorio,
  validarTextoOpcional,
} from "../validacoes/validadores";

export class EspecialidadeServico {
  private get repositorio() {
    return FonteDeDados.getRepository(Especialidade);
  }

  async cadastrar(corpo: unknown): Promise<Especialidade> {
    const dados = garantirCorpoObjeto(corpo);

    // Valida os campos e junta todas as mensagens de erro
    const erros: string[] = [];
    const nome = validarTextoObrigatorio(dados.nome, "nome", 100, erros);
    const descricao = validarTextoOpcional(dados.descricao, "descricao", 255, erros);
    lancarSeHouverErros(erros);

    // Nome repetido (sem diferenciar maiúsculas de minúsculas) dá 409
    const jaExiste = await this.repositorio
      .createQueryBuilder("e")
      .where("LOWER(e.nome) = LOWER(:nome)", { nome })
      .getExists();
    if (jaExiste) {
      throw ErroHttp.conflito(`Já existe uma especialidade chamada '${nome}'.`);
    }

    const especialidade = this.repositorio.create({ nome, descricao });
    return this.repositorio.save(especialidade);
  }

  async listar(): Promise<Especialidade[]> {
    return this.repositorio.find({ order: { nome: "ASC" } });
  }

  async buscarPorId(id: number): Promise<Especialidade> {
    const especialidade = await this.repositorio.findOne({ where: { id } });
    if (!especialidade) {
      throw ErroHttp.naoEncontrado(`Especialidade com id ${id} não encontrada.`);
    }
    return especialidade;
  }
}