const request = require("supertest");
const app = require("../server");

describe("DevTrack API Tests", () => {

  const fakeUserId = "11111111-1111-1111-1111-111111111111";

  // ==========================
  // GET TEST
  // ==========================
  it("GET /api/tasks/:user_id should return tasks", async () => {
    const res = await request(app).get(`/api/tasks/${fakeUserId}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // ==========================
  // POST TEST
  // ==========================
  it("POST /api/tasks should create task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({
        title: "Test Task",
        status: "pending",
        user_id: fakeUserId
      });

    expect(res.statusCode).toBe(201);
  });

});