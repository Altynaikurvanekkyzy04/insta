import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSend, FiSettings, FiHeart } from "react-icons/fi";
import Shell from "../components/Shell";
import Avatar from "../components/Avatar";

const LS_KEY = "insta_demo_user";
const getUser = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch { return null; }
};

export default function Home() {
  const nav = useNavigate();
  const user = getUser();
  const feed = [
    { id: 1, user: "ali", avatar: "https://i.pravatar.cc/150?u=ali", img: "https://picsum.photos/seed/ali/800/600", caption: "Доброе утро!" },
    { id: 2, user: "mira", avatar: "https://i.pravatar.cc/150?u=mira", img: "https://picsum.photos/seed/mira/800/600", caption: "Новый день ✨" },
  ];

  const stories = ["mira","john","nina","arzu","bayan","alex","sam"].map(u=>({u,src:`https://i.pravatar.cc/150?u=${u}`}));

  return (
    <Shell
      title="Instagram"
      left={<button onClick={()=>nav("/direct")} title="Direct"><FiSend className="text-[22px]" /></button>}
      right={<Link to="/settings" title="Настройки"><FiSettings className="text-[22px]" /></Link>}
    >
      <div className="flex gap-3 overflow-x-auto px-3 py-2">
        <div className="flex flex-col items-center text-xs">
          <Avatar src={user?.avatar} size={56} />
          <span className="mt-1">Ваша история</span>
        </div>
        {stories.map(s=>(
          <div key={s.u} className="flex flex-col items-center text-xs">
            <Avatar src={s.src} size={56} ring />
            <span className="mt-1">@{s.u}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-4">
        {feed.map(p=>(
          <article key={p.id} className="border-b border-neutral-200">
            <div className="flex items-center gap-2 px-3 py-2">
              <Avatar src={p.avatar} size={36} />
              <div className="font-semibold">@{p.user}</div>
            </div>
            <img src={p.img} alt="" className="w-full block" />
            <div className="px-3 py-2">
              <div className="flex gap-4 text-[24px]">
                <button aria-label="like"><FiHeart /></button>
                <button aria-label="send"><FiSend /></button>
              </div>
              <p className="mt-2 text-sm"><span className="font-semibold mr-2">@{p.user}</span>{p.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
