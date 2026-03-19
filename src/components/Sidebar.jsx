import React from "react";
import { colors, styles } from "../data";

const Sidebar = ({ suit, setSuit }) => {
  return (
    <div className="w-1/3 bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">Customize Suit</h1>

      {/* Color */}
      <div>
        <h2 className="font-semibold mb-2">Select Color</h2>
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => setSuit({ ...suit, color: c.value })}
              className={`px-4 py-2 border rounded ${
                suit.color === c.value ? "bg-black text-white" : ""
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div className="mt-6">
        <h2 className="font-semibold mb-2">Select Style</h2>
        <div className="flex gap-2">
          {styles.map((s) => (
            <button
              key={s.value}
              onClick={() => setSuit({ ...suit, style: s.value })}
              className={`px-4 py-2 border rounded ${
                suit.style === s.value ? "bg-black text-white" : ""
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;