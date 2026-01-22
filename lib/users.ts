import { promises as fs } from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "users.json");

export type UserRecord = {
  id: number;
  username: string;
  passwordHash: string;
  createdAt: string;
};

export async function getUsers(): Promise<UserRecord[]> {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf-8");
    return JSON.parse(raw) as UserRecord[];
  } catch (e) {
    return [];
  }
}

export async function saveUsers(users: UserRecord[]) {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(users, null, 2), "utf-8");
}

export async function findUserByUsername(username: string) {
  const users = await getUsers();
  return users.find((u) => u.username === username);
}

export async function addUser(user: Omit<UserRecord, "id" | "createdAt">) {
  const users = await getUsers();
  const id = Date.now();
  const newUser: UserRecord = { ...user, id, createdAt: new Date().toISOString() } as UserRecord;
  users.push(newUser);
  await saveUsers(users);
  return newUser;
}
