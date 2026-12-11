import { db } from "../db";
import { users } from "../db/schema";

export type CreateUserResult =
  | { ok: true }
  | { ok: false; error: "Email sudah terdaftar" };

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<CreateUserResult> {
  // shortcut: bcrypt memotong password > 72 byte; cukup untuk registrasi ini, upgrade jika perlu validasi panjang.
  const passwordHash = await Bun.password.hash(input.password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  try {
    await db.insert(users).values({
      name: input.name,
      email: input.email,
      password: passwordHash,
    });
    return { ok: true };
  } catch (err) {
    if (isDuplicateEntry(err)) {
      return { ok: false, error: "Email sudah terdaftar" };
    }
    throw err;
  }
}

function isDuplicateEntry(err: unknown): boolean {
  // Drizzle membungkus error mysql2 di `cause`, jadi cek keduanya.
  if (typeof err !== "object" || err === null) return false;
  const e = err as { code?: unknown; cause?: unknown };
  return e.code === "ER_DUP_ENTRY" || isDuplicateEntry(e.cause);
}
