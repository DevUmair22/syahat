import React from "react";

export const CustomButton = ({ text }) => {
  return (
    <button
      type="submit"
      className="from-[#0B6F77] bg-gradient-to-r to-[#9EC341] text-white text-sm py-2 px-5 w-fit rounded-full font-normal text-center  cursor-pointer active:scale-90 "
    >
      {text}
    </button>
  );
};

