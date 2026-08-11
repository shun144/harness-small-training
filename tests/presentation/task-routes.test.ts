import { describe, expect, it } from "vitest";
import { createApp } from "@/app";

interface TaskResponseBody {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface TaskListResponseBody {
  tasks: TaskResponseBody[];
  total: number;
}

interface ErrorResponseBody {
  error: { code: string; message: string };
}

describe("Task API", () => {
  it("POST /api/tasks でタスクを作成すると201とタスクを返す", async () => {
    const app = createApp();

    const res = await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "買い物" }),
    });

    expect(res.status).toBe(201);
    const body = (await res.json()) as TaskResponseBody;
    expect(body.title).toBe("買い物");
    expect(body.status).toBe("todo");
  });

  it("POST /api/tasks でtitleが空文字なら400とVALIDATION_ERRORを返す", async () => {
    const app = createApp();

    const res = await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });

    expect(res.status).toBe(400);
    const body = (await res.json()) as ErrorResponseBody;
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("POST /api/tasks で未定義フィールドを含むと400を返す", async () => {
    const app = createApp();

    const res = await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "買い物", foo: "bar" }),
    });

    expect(res.status).toBe(400);
  });

  it("GET /api/tasks/:id で存在しないidを指定すると404を返す", async () => {
    const app = createApp();

    const res = await app.request("/api/tasks/11111111-1111-1111-1111-111111111111");

    expect(res.status).toBe(404);
    const body = (await res.json()) as ErrorResponseBody;
    expect(body.error.code).toBe("NOT_FOUND");
  });

  it("GET /api/tasks?status=doneで絞り込める", async () => {
    const app = createApp();
    await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "todoのまま" }),
    });
    await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "完了済み", status: "done" }),
    });

    const res = await app.request("/api/tasks?status=done");

    expect(res.status).toBe(200);
    const body = (await res.json()) as TaskListResponseBody;
    expect(body.total).toBe(1);
    expect(body.tasks[0]?.title).toBe("完了済み");
  });

  it("PATCH /api/tasks/:id で部分更新できる", async () => {
    const app = createApp();
    const createRes = await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "買い物" }),
    });
    const created = (await createRes.json()) as TaskResponseBody;

    const res = await app.request(`/api/tasks/${created.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "done" }),
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as TaskResponseBody;
    expect(body.status).toBe("done");
    expect(body.title).toBe("買い物");
  });

  it("DELETE /api/tasks/:id で削除すると204を返す", async () => {
    const app = createApp();
    const createRes = await app.request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "買い物" }),
    });
    const created = (await createRes.json()) as TaskResponseBody;

    const res = await app.request(`/api/tasks/${created.id}`, { method: "DELETE" });

    expect(res.status).toBe(204);
  });

  it("GET /health は200とstatus okを返す", async () => {
    const app = createApp();

    const res = await app.request("/health");

    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string };
    expect(body.status).toBe("ok");
  });
});
