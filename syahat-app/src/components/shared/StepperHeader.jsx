import React from "react";

export const StepperHeader = ({steps}) => {

  return (
    <div className="flex items-center justify-between lg:justify-center mx-auto flex-wrap w-full max-w-screen-sm px-8">
    {steps.map((step, index) => (
      <React.Fragment key={index}>
        <div className="relative flex items-center flex-col text-green-500">
          <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
            {index + 1}
          </div>
          <p className="text-xs text-center absolute top-8 lg:text-nowrap">{step}</p>
        </div>
        {index !== steps.length - 1 && ( // Render dotted line if not the last step
          <div className="border-b-2 w-16 sm:w-24 bg-gray-400 border-dotted hidden lg:block"></div>
        )}
      </React.Fragment>
    ))}
  </div>
    // <div className="flex items-center justify-between lg:justify-center mx-auto flex-wrap w-full max-w-screen-sm px-8">
    //   <div className="relative flex items-center flex-col text-green-500">
    //     <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
    //       1
    //     </div>
    //     <p className="text-xs text-center absolute top-8 lg:text-nowrap">
    //       Personal Information
    //     </p>
    //   </div>
    //   <div className="border-b-2 w-16 sm:w-24 bg-gray-400 border-dotted hidden lg:block"></div>
    //   <div className="relative flex items-center flex-col text-green-500">
    //     <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
    //       2
    //     </div>
    //     <p className="text-xs text-center absolute top-8 lg:text-nowrap">Agency Detail</p>
    //   </div>
    //   <div className="border-b-2 w-16 sm:w-24 bg-gray-400 border-dotted hidden lg:block"></div>
    //   <div className="relative flex items-center flex-col text-green-500">
    //     <div class="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
    //       3
    //     </div>
    //     <p className="text-xs text-center absolute top-8 lg:text-nowrap">Verification</p>
    //   </div>
    //   <div className="border-b-2 w-16 sm:w-24 bg-gray-400 border-dotted hidden lg:block"></div>
    //   <div className="relative flex items-center flex-col text-green-500">
    //     <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
    //       4
    //     </div>
    //     <p className="text-xs text-center absolute top-8 lg:text-nowrap">Packages</p>
    //   </div>
    //   <div className="border-b-2 w-16 sm:w-24 bg-gray-400 border-dotted hidden lg:block"></div>
    //   <div className="relative flex items-center flex-col text-green-500">
    //     <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-7 h-7 hover:bg-gray-400">
    //       5
    //     </div>
    //     <p className="text-xs text-center absolute top-8 lg:text-nowrap">Payment</p>
    //   </div>
    // </div>
  );
};
