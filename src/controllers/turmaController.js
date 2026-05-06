import {
  getAllTurmas,
  getTurmaById,
  createTurma,
  updateTurma,
  deleteTurma
} from "../models/turmaModel.js";


export const listar = async (req, res) => {
  const turmas = await getAllTurmas();
  res.json(turmas);
};


export const buscarPorId = async (req, res) => {
  const { id } = req.params;
  const turma = await getTurmaById(id);

  if (!turma) {
    return res.status(404).json({ msg: "Turma não encontrada" });
  }

  res.json(turma);
};


export const criar = async (req, res) => {
  const { nome, ano_letivo } = req.body;

  if (!nome || !ano_letivo) {
    return res.status(400).json({ msg: "Campos obrigatórios" });
  }

  await createTurma(req.body);
  res.status(201).json({ msg: "Turma criada" });
};


export const atualizar = async (req, res) => {
  const { id } = req.params;

  await updateTurma(id, req.body);
  res.json({ msg: "Turma atualizada" });
};


export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteTurma(id);
  res.json({ msg: "Turma deletada" });
};