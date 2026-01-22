"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [users, setUsers] = useState<Array<{ id: number; username: string; createdAt: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/users", { credentials: "include" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Unauthorized");
          setLoading(false);
          router.push("/");
          return;
        }
        setUsers(data.users || []);
      } catch (e) {
        setError("שגיאה בטעינת משתמשים");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [router]);

  if (loading) return <div className="p-6">טוען...</div>;
  if (error) return <div className="p-6">שגיאה: {error}</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">רשימת משתמשים</h2>
      {users.length === 0 ? (
        <div>אין משתמשים</div>
      ) : (
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className="p-3 border rounded flex justify-between">
              <div><strong>{u.username}</strong></div>
              <div><small className="text-gray-500">{new Date(u.createdAt).toLocaleString()}</small></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
