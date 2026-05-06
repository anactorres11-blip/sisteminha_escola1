import { db } from "../config/db.js";

export const getAllUsuarios = async () => {
  const [rows] = await db.query(
    "SELECT id, nome, email, perfil FROM usuarios"
  );
  return rows;
};


export const getUsuarioByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM usuarios WHERE email = ?",
    [email]
  );
  return rows[0];
};


export const createUsuario = async (usuario) => {
  const { nome, email, senha, perfil } = usuario;

  const [result] = await db.query(
    "INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)",
    [nome, email, senha, perfil]
  );

  return result;
};


export const updateUsuario = async (id, usuario) => {
  const { nome, email, senha, perfil } = usuario;

  const [result] = await db.query(
    "UPDATE usuarios SET nome=?, email=?, senha=?, perfil=? WHERE id=?",
    [nome, email, senha, perfil, id]
  );

  return result;
};


export const deleteUsuario = async (id) => {
  const [result] = await db.query(
    "DELETE FROM usuarios WHERE id = ?",
    [id]
  );
  return result;
};