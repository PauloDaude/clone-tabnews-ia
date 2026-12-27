import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { Client } from "pg";
import { afterAll, beforeAll, expect, test } from "vitest";

// `next start` roda em produção e não lê o .env.development sozinho.
process.loadEnvFile(".env.development");

const require = createRequire(import.meta.url);
let server;
let baseUrl;

beforeAll(async () => {
  server = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "0",
    ],
    {
      env: { ...process.env, NODE_ENV: "production", NO_COLOR: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    server.once("error", reject);
    server.once("exit", (code, signal) => {
      reject(
        new Error(`O servidor Next.js encerrou: ${signal ?? code}\n${output}`),
      );
    });
    server.stderr.setEncoding("utf8").on("data", (chunk) => {
      output += chunk;
    });
    server.stdout.setEncoding("utf8").on("data", (chunk) => {
      output += chunk;
      const url = output.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)/)?.[1];
      if (url && output.includes("Ready in")) resolve(url);
    });
  });
}, 15_000);

afterAll(async () => {
  if (!server?.pid || server.exitCode !== null || server.signalCode !== null) {
    return;
  }

  const exited = once(server, "exit");
  const forceStop = setTimeout(() => server.kill("SIGKILL"), 3_000);
  try {
    server.kill("SIGTERM");
    await exited;
  } finally {
    clearTimeout(forceStop);
  }
});

test("a home retorna 200 e exibe Em Construção", async () => {
  const response = await fetch(`${baseUrl}/`, {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("<h1>Em Construção</h1>");
}, 15_000);

test("uma rota inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente-vitest`, {
    redirect: "manual",
    signal: AbortSignal.timeout(4_000),
  });

  await response.body?.cancel();
  expect(response.status).toBe(404);
});

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const database = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await database.connect();

  try {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`, {
      signal: AbortSignal.timeout(10_000),
    });
    const body = await response.json();
    const { rows } = await database.query("SHOW max_connections");

    expect(response.status).toBe(200);
    expect(Date.parse(body.updated_at)).toBeGreaterThanOrEqual(before);
    expect(Date.parse(body.updated_at)).toBeLessThanOrEqual(Date.now());

    const status = body.dependencies.database;
    expect(status.version).toBe("19.0");
    expect(status.max_connections).toBe(Number(rows[0].max_connections));
    // pelo menos a conexão deste teste e a do servidor
    expect(status.opened_connections).toBeGreaterThanOrEqual(2);
    expect(status.opened_connections).toBeLessThanOrEqual(
      status.max_connections,
    );
  } finally {
    await database.end();
  }
}, 15_000);

test("GET /api/v1/status responde", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
