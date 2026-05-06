import { db } from "../config/db.js";

export const getAllNotas = async () => {
  const [rows] = await db.query(`
    SELECT 
      n.id,
      a.nome AS aluno,
      d.nome AS disciplina,
      n.nota,
      n.bimestre,
      n.observacao
    FROM notas n
    INNER JOIN alunos a ON n.aluno_id = a.id
    INNER JOIN disciplinas d ON n.disciplina_id = d.id
  `);

  return rows;
};

export const getNotaById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM notas WHERE id = ?",
    [id]
  );
  return rows[0];
};


export const createNota = async (nota) => {
  const { aluno_id, disciplina_id, nota: valor, bimestre, observacao } = nota;

  const [result] = await db.query(
    "INSERT INTO notas (aluno_id, disciplina_id, nota, bimestre, observacao) VALUES (?, ?, ?, ?, ?)",
    [aluno_id, disciplina_id, valor, bimestre, observacao]
  );

  return result;
};

export const updateNota = async (id, nota) => {
  const { aluno_id, disciplina_id, nota: valor, bimestre, observacao } = nota;

  const [result] = await db.query(
    "UPDATE notas SET aluno_id=?, disciplina_id=?, nota=?, bimestre=?, observacao=? WHERE id=?",
    [aluno_id, disciplina_id, valor, bimestre, observacao, id]
  );

  return result;
};


export const deleteNota = async (id) => {
  const [result] = await db.query(
    "DELETE FROM notas WHERE id = ?",
    [id]
  );
  return result;
};