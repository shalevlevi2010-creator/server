import jwt from "jsonwebtoken";
import { UserRecord } from "./users";

const SECRET = process.env.JWT_SECRET || "dev-secret";

export function signToken(user: { id: number; username: string }) {
  return jwt.sign({ sub: user.id, username: user.username }, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET) as { sub: number; username: string; iat: number; exp: number };
  } catch (e) {
    return null;
  }
}

export function userToPublic(user: UserRecord) {
  return { id: user.id, username: user.username, createdAt: user.createdAt };
}
