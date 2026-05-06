import { db } from "../config/db.js";


export const getAllDisciplinas = async () => {
  const [rows] = await db.query("SELECT * FROM disciplinas");
  return rows;
};


export const getDisciplinaById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM disciplinas WHERE id = ?",
    [id]
  );
  return rows[0];
};


export const createDisciplina = async (disciplina) => {
  const { nome, carga_horaria } = disciplina;

  const [result] = await db.query(
    "INSERT INTO disciplinas (nome, carga_horaria) VALUES (?, ?)",
    [nome, carga_horaria]
  );

  return result;
};


export const updateDisciplina = async (id, disciplina) => {
  const { nome, carga_horaria } = disciplina;

  const [result] = await db.query(
    "UPDATE disciplinas SET nome = ?, carga_horaria = ? WHERE id = ?",
    [nome, carga_horaria, id]
  );

  return result;
};

export const deleteDisciplina = async (id) => {
  const [result] = await db.query(
    "DELETE FROM disciplinas WHERE id = ?",
    [id]
  );

  return result;
};