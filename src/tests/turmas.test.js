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

describe("Turmas", () => {

  test("Deve cadastrar turma", async () => {
    const res = await request(app)
      .post("/turmas")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Turma A",
        ano_letivo: 2025
      });

    expect(res.statusCode).toBe(201);
  });

});