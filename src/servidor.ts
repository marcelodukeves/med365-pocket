import "reflect-metadata";
import "dotenv/config";
import { app } from "./app";
import { FonteDeDados } from "./config/fonte-de-dados";

const porta = Number(process.env.PORTA ?? 3000);

async function iniciar(): Promise<void> {
  try {
    await FonteDeDados.initialize();
    console.log("Conexão com o PostgreSQL estabelecida.");

    app.listen(porta, () => {
      console.log(`Med365 Pocket rodando em http://localhost:${porta}`);
    });
  } catch (erro) {
    console.error("Falha ao iniciar a aplicação:", erro);
    process.exit(1);
  }
}

iniciar();
