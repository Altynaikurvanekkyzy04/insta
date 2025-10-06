import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiChevronLeft } from "react-icons/fi";
import Shell from "../components/Shell";
import Avatar from "../components/Avatar";

const LS_KEY = "insta_demo_user";
const getUser = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch { return null; }
};
const clearUser = () => localStorage.removeItem(LS_KEY);

export default function Settings() {
  const nav = useNavigate();
  const u = getUser();
  const logout = () => { clearUser(); nav("/login", { replace: true }); };
  return (
    <Shell title="Настройки" left={<button onClick={()=>nav(-1)}><FiChevronLeft className="text-[22px]" /></button>}>
      <div className="p-4 grid gap-3">
        <div className="flex items-center gap-3 border border-neutral-200 rounded-xl p-3">
          <Avatar src={u?.avatar} size={44} />
          <div>
            <div className="font-semibold">@{u?.username}</div>
            <div className="text-xs text-ink-soft">{u?.bio}</div>
          </div>
          <Link to="/edit" className="ml-auto border rounded-md px-3 py-1 text-sm">Изменить</Link>
        </div>
        <button className="border rounded-xl p-3 text-left">🔔 Уведомления (демо)</button>
        <button className="border rounded-xl p-3 text-left">🔒 Конфиденциальность (демо)</button>
        <button className="border rounded-xl p-3 text-left">👤 Аккаунт (демо)</button>
        <button onClick={logout} className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-3 text-left">Выйти</button>
      </div>
    </Shell>
  );
}
