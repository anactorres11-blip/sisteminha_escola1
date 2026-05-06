import express from "express";
import alunosRoutes from "./routes/alunosRoutes.js";
import professoresRoutes from "./routes/professoresRoutes.js";
import disciplinasRoutes from "./routes/disciplinasRoutes.js";
import turmasRoutes from "./routes/turmasRoutes.js";
import notasRoutes from "./routes/notasRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

// ROTAS
app.use("/auth", authRoutes);
app.use("/alunos", alunosRoutes);
app.use("/professores", professoresRoutes);
app.use("/disciplinas", disciplinasRoutes);
app.use("/turmas", turmasRoutes);
app.use("/notas", notasRoutes);

export default app;