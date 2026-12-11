import { eq } from "drizzle-orm";
import { db } from "../db";
import { userTokens, users } from "../db/schema";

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

export type LoginUserResult =
  | { ok: true; token: string }
  | { ok: false; error: "Email atau password salah" };

export async function loginUser(input: {
  email: string;
  password: string;
}): Promise<LoginUserResult> {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, input.email))
    .limit(1);

  if (!user || !(await Bun.password.verify(input.password, user.password))) {
    return { ok: false, error: "Email atau password salah" };
  }

  // shortcut: token tidak punya masa berlaku/logout; upgrade saat butuh session management.
  const token = crypto.randomUUID();
  await db.insert(userTokens).values({ token, userId: user.id });

  return { ok: true, token };
}

function isDuplicateEntry(err: unknown): boolean {
  // Drizzle membungkus error mysql2 di `cause`, jadi cek keduanya.
  if (typeof err !== "object" || err === null) return false;
  const e = err as { code?: unknown; cause?: unknown };
  return e.code === "ER_DUP_ENTRY" || isDuplicateEntry(e.cause);
}
