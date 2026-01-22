import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByUsername, addUser } from "../../../../lib/users";
import { userToPublic } from "../../../../lib/auth";

export async function POST(req: Request) {
  const body = await req.json();
  const username = (body.username || "").toString().trim();
  const password = (body.password || "").toString();
  if (!username || !password) {
    return NextResponse.json({ error: "username and password required" }, { status: 400 });
  }

  const existing = await findUserByUsername(username);
  if (existing) {
    return NextResponse.json({ error: "user_exists" }, { status: 400 });
  }

  const passwordHash = bcrypt.hashSync(password, 8);
  const newUser = await addUser({ username, passwordHash });

  return NextResponse.json({ user: userToPublic(newUser) }, { status: 201 });
}
