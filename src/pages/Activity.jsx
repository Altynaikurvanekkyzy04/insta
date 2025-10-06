import React from "react";
import Shell from "../components/Shell";

export default function Activity() {
  const items = [
    { id:1, text:"mira поставила лайк вашей записи", when:"2 мин назад" },
    { id:2, text:"ali подписался на вас", when:"1 ч назад" },
  ];
  return (
    <Shell title="Активность">
      <div className="p-3 grid gap-2">
        {items.map(i=>(
          <div key={i.id} className="flex items-center gap-3 border border-neutral-200 rounded-xl p-2">
            <div className="text-[22px]">❤️</div>
            <div>
              <div>{i.text}</div>
              <div className="text-xs text-ink-soft">{i.when}</div>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}