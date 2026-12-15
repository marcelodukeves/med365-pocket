import express from "express";

export const app = express();

// Permite que a API leia corpos de requisição em JSON
app.use(express.json());

// Rota para verificar se a API está no ar
app.get("/saude", (_req, res) => {
  res.status(200).json({ status: "ok", aplicacao: "Med365 Pocket" });
});
