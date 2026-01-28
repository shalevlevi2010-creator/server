"use client";

import React, { useEffect, useState } from "react";

type Boards = {
  rank: string;
  journey: string;
  grades: string;
  name: string;
};

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [boards, setBoards] = useState<Boards>({ rank: "", journey: "", grades: "", name: "" });
  const [status, setStatus] = useState("");
  const [isLocalhost, setIsLocalhost] = useState(false);

  useEffect(() => {
    // Check if running on localhost
    setIsLocalhost(window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
    
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUsername(savedUser);
      setAuthenticated(true);
      loadBoards(savedUser);
    }
  }, []);

  async function loadBoards(user: string) {
    const raw = localStorage.getItem(`boards_${user}`);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setBoards({
          rank: parsed.rank || "",
          journey: parsed.journey || "",
          grades: parsed.grades || "",
          name: parsed.name || "",
        });
      } catch (e) {
        setBoards({ rank: "", journey: "", grades: "", name: "" });
      }
    } else {
      setBoards({ rank: "", journey: "", grades: "", name: "" });
    }
  }

  async function registerUser() {
    if (!username.trim() || !password) {
      setStatus("אנא הזן שם משתמש וסיסמה");
      return;
    }
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Registration failed");
        return;
      }
      setStatus("נרשם בהצלחה — נא להתחבר");
    } catch (e) {
      setStatus("שגיאה בעת רישום");
    }
  }

  async function loginUser() {
    if (!username.trim() || !password) {
      setStatus("אנא הזן שם משתמש וסיסמה");
      return;
    }
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Login failed");
        return;
      }
      // server sets httpOnly cookie for token; keep user locally for boards
      localStorage.setItem("currentUser", data.user.username);
      setUsername(data.user.username);
      setAuthenticated(true);
      setStatus("התחברת בהצלחה");
      loadBoards(data.user.username);
    } catch (e) {
      setStatus("שגיאה בעת התחברות");
    }
  }

  function saveBoards() {
    if (!username) {
      setStatus("אין משתמש פעיל לשמירה");
      return;
    }
    localStorage.setItem(`boards_${username}`, JSON.stringify(boards));
    setStatus("נשמר בהצלחה ✅");
    setTimeout(() => setStatus(""), 2000);
  }

  function logout() {
    localStorage.removeItem("currentUser");
    setAuthenticated(false);
    setPassword("");
    setStatus("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5 flex items-center justify-center" dir="rtl">
      {!authenticated ? (
        <div className="w-full max-w-3xl bg-white p-6 rounded-lg shadow" id="authBox">
          <h2 id="authTitle">יצירת משתמש</h2>
          <input
            id="username"
            placeholder="שם משתמש"
            className="w-full p-2 mt-2 border rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            id="password"
            type="password"
            placeholder="סיסמה"
            className="w-full p-2 mt-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex gap-3 mt-3">
            {isLocalhost && <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700" onClick={registerUser}>הרשם</button>}
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={loginUser}>התחבר</button>
          </div>
          {status && <div className="text-sm text-gray-600 mt-2">{status}</div>}
        </div>
      ) : (
        <div className="w-full max-w-3xl bg-white p-6 rounded-lg shadow" id="dashboard">
          <h2>הלוח האישי</h2>

          <div className="grid grid-cols-3 gap-4 mt-5">
            <div className="border rounded p-3">
              <h3>דרגה</h3>
              <textarea
                id="rank"
                className="w-full mt-2 p-2 border rounded h-16"
                value={boards.rank}
                onChange={(e) => setBoards((s) => ({ ...s, rank: e.target.value }))}
              />
            </div>

            <div className="border rounded p-3 col-span-2">
              <h3>יומן מסע</h3>
              <textarea
                id="journey"
                className="w-full mt-2 p-2 border rounded h-64"
                value={boards.journey}
                onChange={(e) => setBoards((s) => ({ ...s, journey: e.target.value }))}
              />
            </div>

            <div className="border rounded p-3">
              <h3>ציונים חשובים</h3>
              <textarea
                id="grades"
                className="w-full mt-2 p-2 border rounded h-32"
                value={boards.grades}
                onChange={(e) => setBoards((s) => ({ ...s, grades: e.target.value }))}
              />
            </div>

            <div className="border rounded p-3">
              <h3>שם</h3>
              <textarea
                id="name"
                className="w-full mt-2 p-2 border rounded h-16"
                value={boards.name}
                onChange={(e) => setBoards((s) => ({ ...s, name: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700" onClick={saveBoards}>שמור הכל</button>
            <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600" onClick={logout}>התנתק</button>
            <a href="/dashboard" className="inline-block"><button className="px-4 py-2 border rounded">רשימת משתמשים</button></a>
          </div>
          {status && <div className="text-sm text-gray-600 mt-2">{status}</div>}
        </div>
      )}
    </div>
  );
}
