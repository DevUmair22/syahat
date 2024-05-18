import React from "react";

export const BasicModal = ({ settings , children}) => {
  const { isOpen, setIsOpen } = settings;
  if (isOpen) {
    return null;
  }

  return (
<div className="fixed inset-0 z-50 flex items-center justify-center">
  <div className="absolute inset-0 bg-black opacity-50" />

  <div className="bg-white relative rounded-2xl shadow-lg z-10 flex flex-col  h-[90%] w-[70%]  mx-auto my-auto">
    <button 
      className="absolute rounded-full bg-gradient-to-r h-5 w-5 text-center text-xs from-[#0B6F77] to-[#9EC341] top-4 right-4 text-white"
      onClick={() => setIsOpen(!isOpen)}
    >
      ✕
    </button>

      {children}
    
  </div>
</div>

  );
};


