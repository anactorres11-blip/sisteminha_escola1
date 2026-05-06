import { db } from "../config/db.js";
//listar alunos com turma 
export const getAllAlunos = async () => {
  const [rows] = await db.query(`
    SELECT 
      a.id,
      a.nome,
      a.cpf,
      a.email,
      a.telefone,
      a.data_nascimento,
      a.status,
      t.nome AS turma
    FROM alunos a
    LEFT JOIN turmas t ON a.turma_id = t.id
  `);

  return rows;
};


export const getAlunoById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM alunos WHERE id = ?",
    [id]
  );

  return rows[0];
};


export const createAluno = async (aluno) => {
  const {
    nome,
    cpf,
    email,
    telefone,
    data_nascimento,
    turma_id,
    status
  } = aluno;

  const [result] = await db.query(
    `INSERT INTO alunos 
    (nome, cpf, email, telefone, data_nascimento, turma_id, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [nome, cpf, email, telefone, data_nascimento, turma_id, status || "ativo"]
  );

  return result;
};


export const updateAluno = async (id, aluno) => {
  const {
    nome,
    cpf,
    email,
    telefone,
    data_nascimento,
    turma_id,
    status
  } = aluno;

  const [result] = await db.query(
    `UPDATE alunos SET
      nome = ?,
      cpf = ?,
      email = ?,
      telefone = ?,
      data_nascimento = ?,
      turma_id = ?,
      status = ?
    WHERE id = ?`,
    [nome, cpf, email, telefone, data_nascimento, turma_id, status, id]
  );

  return result;
};


export const deleteAluno = async (id) => {
  const [result] = await db.query(
    "DELETE FROM alunos WHERE id = ?",
    [id]
  );

  return result;
};