import crypto from "crypto";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET env var is missing or too short (min 16 chars)");
  }
  return secret;
}

const sign = (payload) =>
  crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");

const safeEqual = (a, b) => {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
};

// ---- Passwords (scrypt) ----
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function isHashed(stored) {
  return typeof stored === "string" && stored.startsWith("scrypt$");
}

export function verifyPassword(password, stored) {
  if (typeof password !== "string" || typeof stored !== "string") return false;
  if (!isHashed(stored)) return safeEqual(password, stored); // legacy plaintext
  const [, salt, hash] = stored.split("$");
  const test = crypto.scryptSync(password, salt, 64).toString("hex");
  return safeEqual(test, hash);
}

// ---- Session token: "<username>.<expiry>.<signature>" ----
export function createSessionToken(username) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `${Buffer.from(username).toString("base64url")}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const payload = `${parts[0]}.${parts[1]}`;
  if (!safeEqual(sign(payload), parts[2])) return null;
  if (Number(parts[1]) < Date.now() / 1000) return null;
  return Buffer.from(parts[0], "base64url").toString();
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
};

// Use at the top of protected route handlers:
//   const denied = requireAdmin(request); if (denied) return denied;
export function requireAdmin(request) {
  let user = null;
  try {
    user = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  } catch (e) {
    console.error(e.message);
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}
