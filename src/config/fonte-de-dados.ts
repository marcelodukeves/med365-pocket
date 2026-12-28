import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Especialidade } from "../entidades/Especialidade";
import { Medico } from "../entidades/Medico";

export const FonteDeDados = new DataSource({
  type: "postgres",
  host: process.env.BANCO_HOST ?? "localhost",
  port: Number(process.env.BANCO_PORTA ?? 5432),
  username: process.env.BANCO_USUARIO ?? "postgres",
  password: process.env.BANCO_SENHA,
  database: process.env.BANCO_NOME ?? "med365_pocket",
  entities: [Especialidade, Medico],
  synchronize: process.env.BANCO_SINCRONIZAR === "true",
  logging: false,
});
