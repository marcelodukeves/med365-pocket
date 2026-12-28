import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
} from "typeorm";
import { Medico } from "./Medico";

@Entity({ name: "especialidades" })
export class Especialidade {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100, unique: true })
  nome!: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  descricao!: string | null;

  @CreateDateColumn({ name: "criado_em" })
  criadoEm!: Date;

  @OneToMany(() => Medico, (medico) => medico.especialidade)
  medicos!: Relation<Medico[]>;
}
