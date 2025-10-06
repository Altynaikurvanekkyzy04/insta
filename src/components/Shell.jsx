import React from "react";
import BottomNav from "./BottomNav";

export default function Shell({ children, title, left, right }) {
  return (
    <div className="max-w-[480px] mx-auto min-h-screen font-ui text-ink">
      <div className="h-12 border-b border-neutral-200 flex items-center px-3">
        <div className="w-16">{left}</div>
        <div className="flex-1 text-center font-semibold">{title}</div>
        <div className="w-16 flex justify-end">{right}</div>
      </div>
      <div className="pb-14">{children}</div>
      <BottomNav />
    </div>
  );
}
