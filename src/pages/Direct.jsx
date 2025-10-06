import React from "react";
import Shell from "../components/Shell";
import Avatar from "../components/Avatar";

export default function Direct() {
  const chats = [
    { id:1, user:"ali", text:"Как дела?", avatar:"https://i.pravatar.cc/150?u=ali" },
    { id:2, user:"mira", text:"Отправила фото", avatar:"https://i.pravatar.cc/150?u=mira" },
  ];
  return (
    <Shell title="Direct">
      <div className="p-3 grid gap-2">
        {chats.map(c=>(
          <div key={c.id} className="flex items-center gap-3 border border-neutral-200 rounded-xl p-2">
            <Avatar src={c.avatar} size={44} />
            <div>
              <div className="font-semibold">@{c.user}</div>
              <div className="text-sm text-ink-soft">{c.text}</div>
            </div>
            <button className="ml-auto text-sm border rounded-md px-2 py-1">Открыть</button>
          </div>
        ))}
      </div>
    </Shell>
  );
}
