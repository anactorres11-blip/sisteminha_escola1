import { db } from "../config/db.js";

export const getAllTurmas = async () => {
  const [rows] = await db.query(`
    SELECT t.*, p.nome AS professor
    FROM turmas t
    LEFT JOIN professores p ON t.professor_id = p.id
  `);
  return rows;
};


export const getTurmaById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM turmas WHERE id = ?",
    [id]
  );
  return rows[0];
};

export const createTurma = async (turma) => {
  const { nome, ano_letivo, professor_id } = turma;

  const [result] = await db.query(
    "INSERT INTO turmas (nome, ano_letivo, professor_id) VALUES (?, ?, ?)",
    [nome, ano_letivo, professor_id]
  );

  return result;
};


export const updateTurma = async (id, turma) => {
  const { nome, ano_letivo, professor_id } = turma;

  const [result] = await db.query(
    "UPDATE turmas SET nome=?, ano_letivo=?, professor_id=? WHERE id=?",
    [nome, ano_letivo, professor_id, id]
  );

  return result;
};


export const deleteTurma = async (id) => {
  const [result] = await db.query(
    "DELETE FROM turmas WHERE id = ?",
    [id]
  );
  return result;
};