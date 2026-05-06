import { db } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registrar = async (req, res) => {
  const { nome, email, senha } = req.body;

  const hash = await bcrypt.hash(senha, 10);

  await db.query(
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
    [nome, email, hash]
  );

  res.status(201).json({ msg: "Usuário criado" });
};

export const login = async (req, res) => {
  const { email, senha } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM usuarios WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    return res.status(401).json({ msg: "Usuário não encontrado" });
  }

  const usuario = rows[0];

  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    return res.status(401).json({ msg: "Senha inválida" });
  }

  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
    expiresIn: "1h"
  });

  res.json({ token });

export const registrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    const hash = await bcrypt.hash(senha, 10);

    await db.query(
      "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
      [nome, email, hash]
    );

    res.status(201).json({ msg: "Usuário criado" });

  } catch (error) {
    console.log("ERRO REAL:", error); 
    res.status(500).json({ erro: "Erro interno" });
  };
}};