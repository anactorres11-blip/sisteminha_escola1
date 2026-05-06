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

describe("Professores", () => {

  test("Deve listar professores", async () => {
    const res = await request(app)
      .get("/professores")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

});