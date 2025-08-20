import React from "react";

const Tags = ({ name, onClick, isSelected }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(name)}
      className={`cursor-pointer border-2 rounded-md px-3 py-1 transition-all ${
        isSelected
          ? "bg-green-600 text-white border-green-700"
          : "border-gray-300 hover:bg-green-200"
      }`}
    >
      {name}
    </button>
  );
};

export default Tags;