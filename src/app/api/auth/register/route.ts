import { NextResponse } from "next/server";
import { createPasswordHash } from "@/lib/auth";
import {
  getUserByEmail,
  createUser,
  createOrganisation,
  createMembership,
  createAuditEvent,
} from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Validation
    if (!name?.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!email?.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    if (!password || password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash the password
    const { salt, hash } = createPasswordHash(password);

    // Create org slug from user's name
    const orgSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "workspace";

    // Create user in SQLite
    const user = createUser({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      passwordSalt: salt,
      passwordHash: hash,
    });

    // Create a default organization for the user
    const org = createOrganisation({
      name: `${name.trim()}'s Workspace`,
      slug: orgSlug,
    });

    // Add membership (user is OWNER of their org)
    createMembership({
      userId: user.id,
      organisationId: org.id,
      role: "OWNER",
    });

    // Add audit event
    createAuditEvent({
      organisationId: org.id,
      actorEmail: user.email,
      action: "user.registered",
      target: user.name,
      ip: "127.0.0.1",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        userId: user.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}
