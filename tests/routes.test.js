import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { afterAll, beforeAll, expect, test } from "vitest";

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
