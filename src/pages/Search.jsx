import React, { useMemo, useState } from "react";
import Shell from "../components/Shell";

export default function Search() {
  const [q, setQ] = useState("");
  const results = useMemo(()=>{
    const all = Array.from({length:30},(_,i)=>`user_${i+1}`);
    return q ? all.filter(n=>n.includes(q.toLowerCase())) : all.slice(0,12);
  },[q]);
  return (
    <Shell title="Поиск">
      <div className="p-3">
        <input className="w-full border border-neutral-300 rounded-md px-3 py-2" placeholder="Поиск" value={q} onChange={(e)=>setQ(e.target.value)} />
        <div className="grid grid-cols-3 gap-1 mt-3">
          {results.map(r=>(
            <img key={r} src={`https://picsum.photos/seed/${r}/400/400`} alt="" className="w-full aspect-square object-cover" />
          ))}
        </div>
      </div>
    </Shell>
  );
}
