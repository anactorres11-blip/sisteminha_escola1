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

describe("Disciplinas", () => {

  test("Não deve cadastrar sem carga horária", async () => {
    const res = await request(app)
      .post("/disciplinas")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Matemática"
      });

    expect(res.statusCode).toBe(400);
  });

});