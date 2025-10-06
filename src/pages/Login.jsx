import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LS_KEY = "insta_demo_user";
const setUser = (u) => localStorage.setItem(LS_KEY, JSON.stringify(u));

export default function Login() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");

  const onLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    setUser({
      username: username.trim(),
      avatar: avatar.trim() || "https://i.pravatar.cc/150?img=3",
      bio: "О себе",
    });
    nav("/home", { replace: true });
  };

  return (
    <div className="max-w-[420px] mx-auto mt-16 p-6 border border-neutral-200 rounded-xl">
      <div className="text-center mb-4 text-ink font-semibold text-xl">Insta-like</div>
      <form onSubmit={onLogin} className="grid gap-3">
        <input className="border border-neutral-300 rounded-md px-3 py-2" placeholder="Имя пользователя" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <input className="border border-neutral-300 rounded-md px-3 py-2" placeholder="URL аватара (необязательно)" value={avatar} onChange={(e)=>setAvatar(e.target.value)} />
        <button className="bg-black text-white rounded-md py-2">Войти</button>
      </form>
      <p className="text-xs text-ink-soft mt-3">Поддерживается аватар по ссылке (например, Imgur/Cloudinary). Если оставить пустым — поставим заглушку.</p>
    </div>
  );
}
