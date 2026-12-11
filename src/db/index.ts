import { drizzle } from "drizzle-orm/mysql2";
import { createPool } from "mysql2/promise";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum di-set (cek .env / .env.example)");

const pool = createPool(url);
export const db = drizzle(pool, { schema, mode: "default" });
