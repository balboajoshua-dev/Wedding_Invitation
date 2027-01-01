import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const configPath = path.resolve("dist/server/wrangler.json");
const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID ?? "";
const accountId = process.env.CLOUDFLARE_ACCOUNT_ID ?? "";

if (
  !/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(
    databaseId
  )
) {
  throw new Error("CLOUDFLARE_D1_DATABASE_ID must be a D1 database UUID.");
}
if (!/^[\da-f]{32}$/i.test(accountId)) {
  throw new Error("CLOUDFLARE_ACCOUNT_ID must be a 32-character Cloudflare account ID.");
}

const config = JSON.parse(await readFile(configPath, "utf8"));
const database = config.d1_databases?.find((binding) => binding.binding === "DB");
if (!database) {
  throw new Error('The generated Worker config does not include the "DB" binding.');
}

config.name = "rei-geneva-wedding";
config.account_id = accountId;
config.workers_dev = true;
database.database_name = "rei-geneva-rsvp";
database.database_id = databaseId;
database.migrations_dir = "../../drizzle";

await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
