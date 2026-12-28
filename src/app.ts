import express from "express";
import { rotasEspecialidades } from "./rotas/especialidades.rotas";
import { rotasMedicos } from "./rotas/medicos.rotas";
import { rotaNaoEncontrada, tratadorDeErros } from "./middlewares/tratadorDeErros";

export const app = express();

// Permite que a API leia corpos de requisição em JSON
app.use(express.json());

// Rota para verificar se a API está no ar
app.get("/saude", (_req, res) => {
  res.status(200).json({ status: "ok", aplicacao: "Med365 Pocket" });
});

app.use("/especialidades", rotasEspecialidades);
app.use("/medicos", rotasMedicos);

// Estes dois middlewares devem ficar sempre por último
app.use(rotaNaoEncontrada);
app.use(tratadorDeErros);