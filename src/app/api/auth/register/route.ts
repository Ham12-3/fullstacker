import { NextResponse } from "next/server";
import { createPasswordHash } from "@/lib/auth";
import { getUserByEmail, getStoreSnapshot } from "@/lib/store";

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

    // Create user ID
    const userId = `user_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;

    // Create org ID and slug from user's name
    const orgSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const orgId = `org_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;

    // Get the store and add the user directly
    const store = getStoreSnapshot();

    // Add user
    store.users.unshift({
      id: userId,
      email: email.trim().toLowerCase(),
      name: name.trim(),
      passwordSalt: salt,
      passwordHash: hash,
    });

    // Create a default organization for the user
    store.organisations.unshift({
      id: orgId,
      name: `${name.trim()}'s Workspace`,
      slug: orgSlug || "workspace",
    });

    // Add membership (user is OWNER of their org)
    store.memberships.push({
      userId,
      organisationId: orgId,
      role: "OWNER",
    });

    // Add audit event
    store.auditEvents.unshift({
      id: `evt_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`,
      organisationId: orgId,
      actorEmail: email.trim().toLowerCase(),
      action: "user.registered",
      target: name.trim(),
      createdAt: new Date().toISOString(),
      ip: "127.0.0.1",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        userId,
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
