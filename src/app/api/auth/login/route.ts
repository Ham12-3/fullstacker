import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyPassword, SESSION_COOKIE_NAME } from "@/lib/auth";
import { getUserByEmail, createSession } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validation
    if (!email?.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!password) {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    // Find user
    const user = getUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Check if user has password set (might be OAuth only user)
    if (!user.passwordSalt || !user.passwordHash) {
      return NextResponse.json(
        { error: "Please sign in with Google" },
        { status: 401 }
      );
    }

    // Verify password
    const isValid = verifyPassword(password, user.passwordSalt, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create session (24 hours)
    const session = createSession({
      userId: user.id,
      ttlMs: 24 * 60 * 60 * 1000,
      mfaVerified: !user.mfaEnabled, // If MFA not enabled, consider it verified
    });

    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, session.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: new Date(session.expiresAt),
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      requiresMfa: user.mfaEnabled && !session.mfaVerified,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
