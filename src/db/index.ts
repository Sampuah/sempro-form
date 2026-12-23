import { drizzle } from "drizzle-orm/bun-sqlite";
import * as schema from "./schema";

export const db = drizzle("sempro.db", { schema });
db.$client.run("PRAGMA journal_mode = WAL;");
