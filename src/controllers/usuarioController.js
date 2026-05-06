import {
  getAllUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario
} from "../models/usuarioModel.js";
import bcrypt from "bcrypt";


export const listar = async (req, res) => {
  const usuarios = await getAllUsuarios();
  res.json(usuarios);
};


export const criar = async (req, res) => {
  const { nome, email, senha, perfil } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ msg: "Campos obrigatórios" });
  }

  const hash = await bcrypt.hash(senha, 10);

  await createUsuario({
    nome,
    email,
    senha: hash,
    perfil
  });

  res.status(201).json({ msg: "Usuário criado" });
};


export const atualizar = async (req, res) => {
  const { id } = req.params;
  const { senha } = req.body;

  if (senha) {
    req.body.senha = await bcrypt.hash(senha, 10);
  }

  await updateUsuario(id, req.body);
  res.json({ msg: "Usuário atualizado" });
};

export const deletar = async (req, res) => {
  const { id } = req.params;

  await deleteUsuario(id);
  res.json({ msg: "Usuário deletado" });
};