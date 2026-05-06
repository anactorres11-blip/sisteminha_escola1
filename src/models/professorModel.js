import { db } from "../config/db.js";

export const getAllProfessores = async () => {
  const [rows] = await db.query("SELECT * FROM professores");
  return rows;
};


export const getProfessorById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM professores WHERE id = ?",
    [id]
  );
  return rows[0];
};

export const createProfessor = async (professor) => {
  const { nome, email, telefone, especialidade } = professor;

  const [result] = await db.query(
    "INSERT INTO professores (nome, email, telefone, especialidade) VALUES (?, ?, ?, ?)",
    [nome, email, telefone, especialidade]
  );

  return result;
};

export const updateProfessor = async (id, professor) => {
  const { nome, email, telefone, especialidade } = professor;

  const [result] = await db.query(
    "UPDATE professores SET nome=?, email=?, telefone=?, especialidade=? WHERE id=?",
    [nome, email, telefone, especialidade, id]
  );

  return result;
};

export const deleteProfessor = async (id) => {
  const [result] = await db.query(
    "DELETE FROM professores WHERE id = ?",
    [id]
  );
  return result;
};