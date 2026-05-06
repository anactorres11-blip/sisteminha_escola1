import {
  getAllAlunos,
  createAluno,
  updateAluno,
  deleteAluno
} from "../models/alunoModel.js";

export const listar = async (req, res) => {
  const alunos = await getAllAlunos();
  res.json(alunos);
};

export const criar = async (req, res) => {
  const { nome, cpf, turma_id } = req.body;

  if (!nome) {
    return res.status(400).json({ msg: "Nome obrigatório" });
  }

  await createAluno(nome, cpf, turma_id);

  res.status(201).json({ msg: "Aluno criado" });
};

export const atualizar = async (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;

  await updateAluno(id, nome);

  res.json({ msg: "Atualizado" });
};

export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteAluno(id);

  res.json({ msg: "Deletado" });
};