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
    email: user.request._data.email,
    senha: "123456"
  });

  token = login.body.token;
});

describe("Notas", () => {

  test("Deve cadastrar nota", async () => {
    const res = await request(app)
      .post("/notas")
      .set("Authorization", `Bearer ${token}`)
      .send({
        aluno_id: 1,
        disciplina_id: 1,
        nota: 8.5,
        bimestre: "1"
      });

    expect(res.statusCode).toBe(201);
  });

});