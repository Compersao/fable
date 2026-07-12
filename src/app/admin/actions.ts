"use server";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "constelacao_admin";

function sessionToken(password: string): string {
  return createHmac("sha256", `constelacao-admin-v1:${password}`)
    .update("session")
    .digest("hex");
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const store = await cookies();
  const cookie = store.get(COOKIE_NAME)?.value;
  if (!cookie) return false;
  const expected = sessionToken(password);
  const a = Buffer.from(cookie);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function loginAction(formData: FormData): Promise<void> {
  const password = process.env.ADMIN_PASSWORD;
  const attempt = String(formData.get("password") ?? "");

  if (password && attempt.length > 0) {
    const a = createHmac("sha256", "constelacao-login").update(attempt).digest();
    const b = createHmac("sha256", "constelacao-login").update(password).digest();
    if (a.length === b.length && timingSafeEqual(a, b)) {
      const store = await cookies();
      store.set(COOKIE_NAME, sessionToken(password), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });
      redirect("/admin");
    }
  }
  redirect("/admin?erro=1");
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  redirect("/admin");
}
