const LOCAL_HOSTS = ["localhost", "127.0.0.1"];

export function databaseConfig(env = process.env) {
  if (env.DATABASE_URL) {
    const { hostname } = new URL(env.DATABASE_URL);

    return {
      connectionString: env.DATABASE_URL,
      ssl: !LOCAL_HOSTS.includes(hostname),
    };
  }

  return {
    host: env.POSTGRES_HOST,
    port: Number(env.POSTGRES_PORT),
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
    ssl: !LOCAL_HOSTS.includes(env.POSTGRES_HOST),
  };
}

export function formatVersion(serverVersion) {
  return serverVersion.split(/\s/)[0];
}
