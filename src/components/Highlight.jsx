import React from "react";

export default function Highlight({ label, empty }) {
  return (
    <div className="w-20 flex-shrink-0">
      <div
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border ${
          empty ? "border-neutral-300" : "border-transparent"
        } overflow-hidden bg-white`}
      >
        {empty ? (
          <span className="text-2xl text-neutral-400">+</span>
        ) : (
          <img
            src={`https://picsum.photos/seed/${encodeURIComponent(
              label
            )}/120/120`}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="mt-1 truncate text-center text-xs text-neutral-600">
        {label}
      </div>
    </div>
  );
}
