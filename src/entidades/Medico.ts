import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from "typeorm";
import { Especialidade } from "./Especialidade";

@Entity({ name: "medicos" })
export class Medico {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 150 })
  nome!: string;

  @Column({ type: "varchar", length: 20, unique: true })
  crm!: string;

  @Column({ type: "varchar", length: 150 })
  email!: string;

  @Column({ name: "especialidade_id", type: "int" })
  especialidadeId!: number;

  @ManyToOne(() => Especialidade, (especialidade) => especialidade.medicos, {
    nullable: false,
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "especialidade_id" })
  especialidade!: Relation<Especialidade>;

  @CreateDateColumn({ name: "criado_em" })
  criadoEm!: Date;
}
