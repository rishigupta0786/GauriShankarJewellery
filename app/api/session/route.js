import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export async function GET(request) {
  try {
    const user = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
    return NextResponse.json({ loggedIn: !!user });
  } catch {
    return NextResponse.json({ loggedIn: false });
  }
}
