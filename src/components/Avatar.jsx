import React from "react";

export default function Avatar({ src, size = 44, ring = false }) {
  return (
    <div className={ring ? "story-ring rounded-full" : ""} style={{ width: size + 4, height: size + 4 }}>
      <img src={src} alt="" className="rounded-full object-cover" style={{ width: size, height: size, margin: 2 }} />
    </div>
  );
}