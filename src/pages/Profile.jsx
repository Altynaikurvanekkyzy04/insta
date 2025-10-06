import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiSettings } from "react-icons/fi";
import Shell from "../components/Shell";
import Avatar from "../components/Avatar";
import ModalList from "../components/ModalList";
import Highlight from "../components/Highlight";

const LS_KEY = "insta_demo_user";
const getUser = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch { return null; }
};

export default function Profile() {
  const user = getUser();
  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);

  const posts = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  const followers = [
    "mira",
    "ali",
    "bayan",
    "nina",
    "sam",
    "arzu",
    "john",
    "alex",
    "mike",
    "liza",
  ];
  const following = [
    "design_daily",
    "coding_fun",
    "travel_kg",
    "classic_hotel",
    "gtech_osh",
    "coffee_hub",
    "friends1",
    "friends2",
  ];

  if (!user) return null;

  return (
    <Shell
      title={user.username}
      right={
        <Link to="/settings" title="Настройки">
          <FiSettings className="text-[20px]" />
        </Link>
      }
    >
      <div className="p-4">
        <div className="flex items-center gap-6">
          <Avatar src={user.avatar} size={88} />
          <div className="grid flex-1 grid-cols-3 gap-2 text-center">
            <button className="leading-tight">
              <div className="text-base font-semibold">{posts.length}</div>
              <div className="text-xs text-neutral-500">Публикации</div>
            </button>
            <button
              onClick={() => setShowFollowers(true)}
              className="leading-tight"
            >
              <div className="text-base font-semibold">{followers.length}</div>
              <div className="text-xs text-neutral-500">Подписчики</div>
            </button>
            <button
              onClick={() => setShowFollowing(true)}
              className="leading-tight"
            >
              <div className="text-base font-semibold">{following.length}</div>
              <div className="text-xs text-neutral-500">Подписки</div>
            </button>
          </div>
        </div>

        <div className="mt-3">
          <div className="font-semibold">@{user.username}</div>
          <div className="text-sm text-neutral-600">{user.bio}</div>
          <div className="mt-2 flex gap-2">
            <Link
              to="/edit"
              className="inline-block rounded-md border px-3 py-1 text-sm"
            >
              Редактировать профиль
            </Link>
            <button className="rounded-md border px-3 py-1 text-sm">
              Поделиться профилем
            </button>
          </div>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          <Highlight label="Новое" empty />
          <Highlight label="Актуальное" />
          <Highlight label="Путешествия" />
          <Highlight label="Работа" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1">
          {posts.map((k) => (
            <img
              key={k}
              src={`https://picsum.photos/seed/${k}/400/400`}
              alt=""
              className="aspect-square w-full object-cover"
            />
          ))}
        </div>
      </div>

      <ModalList
        open={showFollowers}
        title="Подписчики"
        items={followers}
        onClose={() => setShowFollowers(false)}
      />
      <ModalList
        open={showFollowing}
        title="Подписки"
        items={following}
        onClose={() => setShowFollowing(false)}
      />
    </Shell>
  );
}
