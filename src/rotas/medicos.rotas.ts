import { Router } from "express";
import { MedicoControlador } from "../controladores/MedicoControlador";

export const rotasMedicos = Router();

rotasMedicos.post("/", MedicoControlador.cadastrar);
rotasMedicos.get("/", MedicoControlador.listar);
rotasMedicos.get("/:id", MedicoControlador.buscarPorId);