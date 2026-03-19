import React from "react";

const Preview = ({ suit }) => {
  const getSuitStyle = () => {
    let base = "w-64 h-80 rounded-lg flex items-center justify-center text-white text-xl font-bold";

    if (suit.color === "black") base += " bg-black";
    if (suit.color === "blue") base += " bg-blue-700";
    if (suit.color === "gray") base += " bg-gray-500";

    return base;
  };

  return (
    <div className="w-2/3 flex flex-col items-center justify-center">
      <div className={getSuitStyle()}>
        {suit.style.toUpperCase()}
      </div>

      <p className="mt-4 text-lg">
        Color: <b>{suit.color}</b> | Style: <b>{suit.style}</b>
      </p>
    </div>
  );
};

export default Preview;