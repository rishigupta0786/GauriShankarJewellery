import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import {
  SESSION_COOKIE,
  createSessionToken,
  hashPassword,
  isHashed,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";

// Simple in-memory throttle: 5 failed attempts per IP per 15 minutes.
const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;

function tooManyAttempts(ip) {
  const rec = attempts.get(ip);
  if (!rec || Date.now() - rec.start > WINDOW_MS) return false;
  return rec.count >= MAX_FAILS;
}
function recordFail(ip) {
  const rec = attempts.get(ip);
  if (!rec || Date.now() - rec.start > WINDOW_MS) attempts.set(ip, { count: 1, start: Date.now() });
  else rec.count++;
}

export async function POST(req) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (tooManyAttempts(ip)) {
      return NextResponse.json({ message: "Too many attempts. Try again later." }, { status: 429 });
    }

    const { username, password } = await req.json();
    if (typeof username !== "string" || typeof password !== "string") {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    await connectDB();
    const user = await AdminUser.findOne({ username });

    if (!user || !verifyPassword(password, user.password)) {
      recordFail(ip);
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // Transparently upgrade legacy plaintext passwords to a hash.
    if (!isHashed(user.password)) {
      user.password = hashPassword(password);
      await user.save();
    }

    attempts.delete(ip);
    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set(SESSION_COOKIE, createSessionToken(user.username), sessionCookieOptions);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
