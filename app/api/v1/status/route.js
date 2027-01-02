import { Pool } from "pg";
import { databaseConfig } from "../../../../infra/database.js";

const pool = new Pool(databaseConfig());

// Sem este listener, uma conexão ociosa que cai derruba o processo.
pool.on("error", (error) => console.error(error));

export const dynamic = "force-dynamic";

export async function GET() {
  const { rows } = await pool.query(`
    SELECT
      split_part(current_setting('server_version'), ' ', 1) AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: { database: rows[0] },
  });
}
