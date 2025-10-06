import React from "react";

export default function ModalList({ open, title, items, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50">
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[480px] rounded-t-2xl bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="font-semibold">{title}</div>
          <button onClick={onClose} className="text-sm text-blue-600">
            Закрыть
          </button>
        </div>
        <div className="max-h-[50vh] overflow-y-auto divide-y">
          {items.map((u) => (
            <div key={u} className="flex items-center gap-3 py-2">
              <img
                src={`https://i.pravatar.cc/150?u=${u}`}
                alt=""
                className="h-8 w-8 rounded-full object-cover"
              />
              <div className="text-sm">@{u}</div>
              <button className="ml-auto rounded-md border px-2 py-1 text-xs">
                Подписаться
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
