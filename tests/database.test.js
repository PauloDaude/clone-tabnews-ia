import { expect, test } from "vitest";
import { databaseConfig, formatVersion } from "../infra/database.js";

const credentials = {
  POSTGRES_HOST: "localhost",
  POSTGRES_PORT: "5432",
  POSTGRES_USER: "user",
  POSTGRES_PASSWORD: "password",
  POSTGRES_DB: "db",
};

test("usa as credenciais separadas, sem SSL no banco local", () => {
  expect(databaseConfig(credentials)).toEqual({
    host: "localhost",
    port: 5432,
    user: "user",
    password: "password",
    database: "db",
    ssl: false,
  });
});

test("prefere a DATABASE_URL e usa SSL em banco remoto", () => {
  const url = "postgres://user:password@db.example.com/db";

  expect(databaseConfig({ ...credentials, DATABASE_URL: url })).toEqual({
    connectionString: url,
    ssl: true,
  });
});

test("remove o sufixo de build da versão do banco", () => {
  expect(formatVersion("19.0 (654000a6)")).toBe("19.0");
  expect(formatVersion("19.0")).toBe("19.0");
});
