import {
  getAllDisciplinas,
  getDisciplinaById,
  createDisciplina,
  updateDisciplina,
  deleteDisciplina
} from "../models/disciplinaModel.js";


export const listar = async (req, res) => {
  const disciplinas = await getAllDisciplinas();
  res.json(disciplinas);
};


export const buscarPorId = async (req, res) => {
  const { id } = req.params;

  const disciplina = await getDisciplinaById(id);

  if (!disciplina) {
    return res.status(404).json({ msg: "Disciplina não encontrada" });
  }

  res.json(disciplina);
};


export const criar = async (req, res) => {
  const { nome, carga_horaria } = req.body;

  if (!nome || !carga_horaria) {
    return res.status(400).json({ msg: "Campos obrigatórios" });
  }

  await createDisciplina(req.body);

  res.status(201).json({ msg: "Disciplina criada" });
};


export const atualizar = async (req, res) => {
  const { id } = req.params;

  await updateDisciplina(id, req.body);

  res.json({ msg: "Disciplina atualizada" });
};


export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteDisciplina(id);

  res.json({ msg: "Disciplina deletada" });
};