import { useState } from "react";

export default function CarCard({ title, onExpand }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="
        border rounded-2xl p-4
        w-full
        transition-all duration-300
        bg-white
        cursor-pointer
      "
    >
      <h3 className="font-bold">{title}</h3>

      <button
        onClick={(e) => {
          e.stopPropagation(); // important
          setOpen((v) => !v);
        }}
        className="text-sm text-blue-600 mt-2"
      >
        {open ? "Hide details" : "Show details"}
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-gray-500">
          Driver included, premium interior, VIP comfort.
        </p>
      </div>

      {/* Expand whole column */}
      <button
        onClick={onExpand}
        className="mt-3 text-xs underline text-gray-500"
      >
        Expand
      </button>
    </div>
  );
}
