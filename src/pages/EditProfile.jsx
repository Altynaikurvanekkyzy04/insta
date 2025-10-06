import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiChevronLeft } from "react-icons/fi";
import Shell from "../components/Shell";

const LS_KEY = "insta_demo_user";
const getUser = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch { return null; }
};
const setUser = (u) => localStorage.setItem(LS_KEY, JSON.stringify(u));

export default function EditProfile() {
  const u = getUser();
  const nav = useNavigate();
  const [username, setUsername] = useState(u?.username || "");
  const [avatar, setAvatar] = useState(u?.avatar || "");
  const [bio, setBio] = useState(u?.bio || "");

  const onSave = () => {
    if (!username.trim()) return;
    setUser({ username: username.trim(), avatar: avatar.trim() || "https://i.pravatar.cc/150?img=3", bio: bio.trim() });
    nav("/profile");
  };

  return (
    <Shell title="Редактировать профиль" left={<button onClick={()=>nav(-1)}><FiChevronLeft className="text-[22px]" /></button>}>
      <div className="p-4 grid gap-3">
        <label className="grid gap-1">
          <span className="text-sm text-ink-soft">Имя пользователя</span>
          <input className="border border-neutral-300 rounded-md px-3 py-2" value={username} onChange={(e)=>setUsername(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-ink-soft">URL аватара</span>
          <input className="border border-neutral-300 rounded-md px-3 py-2" value={avatar} onChange={(e)=>setAvatar(e.target.value)} placeholder="https://..." />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-ink-soft">Био</span>
          <textarea rows={3} className="border border-neutral-300 rounded-md px-3 py-2" value={bio} onChange={(e)=>setBio(e.target.value)} />
        </label>
        <div className="flex gap-2">
          <button onClick={onSave} className="bg-black text-white rounded-md px-4 py-2">Сохранить</button>
          <button onClick={()=>nav("/profile")} className="border rounded-md px-4 py-2">Отмена</button>
        </div>
      </div>
    </Shell>
  );
}
