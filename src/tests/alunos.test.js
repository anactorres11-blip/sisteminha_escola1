import request from "supertest";
import app from "../app.js";

let token;

beforeAll(async () => {
  const user = await request(app).post("/auth/registrar").send({
    nome: "Admin",
    email: `admin${Date.now()}@email.com`,
    senha: "123456"
  });

  const login = await request(app).post("/auth/login").send({
    email: user.body.email || user.request._data.email,
    senha: "123456"
  });

  token = login.body.token;
});

describe("Alunos", () => {

  test("Deve listar alunos", async () => {
    const res = await request(app)
      .get("/alunos")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

  test("Não deve cadastrar aluno sem nome", async () => {
    const res = await request(app)
      .post("/alunos")
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(res.statusCode).toBe(400);
  });

});