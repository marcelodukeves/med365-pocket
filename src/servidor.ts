import "dotenv/config";
import { app } from "./app";

const porta = Number(process.env.PORTA ?? 3000);

app.listen(porta, () => {
  console.log(`Med365 Pocket rodando em http://localhost:${porta}`);
});
