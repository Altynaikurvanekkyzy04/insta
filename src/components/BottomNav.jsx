import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiSearch, FiHeart, FiUser, FiPlusSquare } from "react-icons/fi";

export default function BottomNav() {
  const Item = ({ to, icon, label }) => (
    <Link to={to} className="flex flex-col items-center justify-center w-full py-2 text-ink">
      <div className="text-[24px] leading-none">{icon}</div>
    </Link>
  );
  return (
    <div className="fixed bottom-0 left-0 right-0">
      <div className="max-w-[480px] mx-auto border-t border-neutral-200 bg-white grid grid-cols-5">
        <Item to="/home" icon={<FiHome />} />
        <Item to="/search" icon={<FiSearch />} />
        <Item to="/create" icon={<FiPlusSquare />} />
        <Item to="/activity" icon={<FiHeart />} />
        <Item to="/profile" icon={<FiUser />} />
      </div>
    </div>
  );
}
