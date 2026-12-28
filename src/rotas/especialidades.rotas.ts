import { Router } from "express";
import { EspecialidadeControlador } from "../controladores/EspecialidadeControlador";

export const rotasEspecialidades = Router();

rotasEspecialidades.post("/", EspecialidadeControlador.cadastrar);
rotasEspecialidades.get("/", EspecialidadeControlador.listar);
rotasEspecialidades.get("/:id", EspecialidadeControlador.buscarPorId);