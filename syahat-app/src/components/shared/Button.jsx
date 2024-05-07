import React from "react";

export const CustomButton = ({ text }) => {
  return (
    <button
      type="submit"
      className="bg-green-400 text-white text-xs py-2 px-4 w-fit rounded-full font-medium text-center  cursor-pointer active:scale-90 "
    >
      {text}
    </button>
  );
};

