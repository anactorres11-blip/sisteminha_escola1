import {
  getAllProfessores,
  getProfessorById,
  createProfessor,
  updateProfessor,
  deleteProfessor
} from "../models/professorModel.js";


export const listar = async (req, res) => {
  const professores = await getAllProfessores();
  res.json(professores);
};


export const buscarPorId = async (req, res) => {
  const { id } = req.params;
  const professor = await getProfessorById(id);

  if (!professor) {
    return res.status(404).json({ msg: "Professor não encontrado" });
  }

  res.json(professor);
};


export const criar = async (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ msg: "Nome obrigatório" });
  }

  await createProfessor(req.body);
  res.status(201).json({ msg: "Professor criado" });
};


export const atualizar = async (req, res) => {
  const { id } = req.params;

  await updateProfessor(id, req.body);
  res.json({ msg: "Professor atualizado" });
};


export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteProfessor(id);
  res.json({ msg: "Professor deletado" });
};


