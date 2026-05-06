import {
  getAllNotas,
  getNotaById,
  createNota,
  updateNota,
  deleteNota
} from "../models/notaModel.js";

export const listar = async (req, res) => {
  const notas = await getAllNotas();
  res.json(notas);
};


export const buscarPorId = async (req, res) => {
  const { id } = req.params;
  const nota = await getNotaById(id);

  if (!nota) {
    return res.status(404).json({ msg: "Nota não encontrada" });
  }

  res.json(nota);
};


export const criar = async (req, res) => {
  const { aluno_id, disciplina_id, nota, bimestre } = req.body;

  if (!aluno_id || !disciplina_id || !nota || !bimestre) {
    return res.status(400).json({ msg: "Campos obrigatórios" });
  }

  await createNota(req.body);
  res.status(201).json({ msg: "Nota criada" });
};


export const atualizar = async (req, res) => {
  const { id } = req.params;

  await updateNota(id, req.body);
  res.json({ msg: "Nota atualizada" });
};


export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteNota(id);
  res.json({ msg: "Nota deletada" });
};