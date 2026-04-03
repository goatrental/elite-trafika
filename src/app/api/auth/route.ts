import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const VALID_USERNAME = "elitetrafika";
const VALID_PASSWORD = "12345";
const SESSION_TOKEN = "elitetrafika_admin_session_2026";
const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      const response = NextResponse.json({ success: true });
      response.cookies.set(COOKIE_NAME, SESSION_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_MAX_AGE,
        path: "/",
      });
      return response;
    }

    return NextResponse.json(
      { error: "Neplatné přihlašovací údaje" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { error: "Neplatný požadavek" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return NextResponse.json({ success: true });
}
