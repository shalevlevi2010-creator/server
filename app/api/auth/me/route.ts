import { NextResponse } from "next/server";
import { verifyToken, userToPublic } from "../../../../lib/auth";
import { getUsers } from "../../../../lib/users";

function getTokenFromRequest(req: Request) {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) return auth.slice(7);
  const cookie = req.headers.get("cookie") || "";
  const m = cookie.match(/(?:^|; )token=([^;]+)/);
  if (m) return decodeURIComponent(m[1]);
  return null;
}

export async function GET(req: Request) {
  const token = getTokenFromRequest(req);
  if (!token) return NextResponse.json({ error: "not_authenticated" }, { status: 401 });

  const payload = verifyToken(token);
  if (!payload) return NextResponse.json({ error: "invalid_token" }, { status: 401 });

  const users = await getUsers();
  const user = users.find((u) => u.id === payload.sub);
  if (!user) return NextResponse.json({ error: "not_found" }, { status: 404 });

  return NextResponse.json({ user: userToPublic(user) });
}
