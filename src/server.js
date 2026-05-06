import dotenv from 'dotenv';
dotenv.config();

console.log('TESTE INICIO');
console.log('USER:', process.env.DB_USER);
console.log('PASS:', process.env.DB_PASSWORD);

import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});