import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByUsername } from "../../../../lib/users";
import { signToken, userToPublic } from "../../../../lib/auth";

export async function POST(req: Request) {
  const body = await req.json();
  const username = (body.username || "").toString().trim();
  const password = (body.password || "").toString();

  if (!username || !password) {
    return NextResponse.json({ error: "username and password required" }, { status: 400 });
  }

  const user = await findUserByUsername(username);
  if (!user) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  const token = signToken({ id: user.id, username: user.username });
  const res = NextResponse.json({ user: userToPublic(user), token }, { status: 200 });
  res.cookies.set("token", token, { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
