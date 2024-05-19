import React from "react";

export const StepperHeader = ({ current }) => {
  const TourSteps = {
    BASIC_DETAILS: "Basic Details",
    TOUR_ITENERARY: "Tour Itinerary",
    TOUR_DETAILS: "Tour Details & Activities",
    TOUR_PACKAGES: "Tour Packages"
  };

  const steps = Object.keys(TourSteps);

  return (
    <div className="flex items-center justify-between lg:justify-center mx-auto flex-wrap w-full max-w-screen-sm ">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="relative flex items-center flex-col text-[#558F69]">
            <div
              className={`border-2 border-[#558F69] rounded-full flex items-center justify-center w-8 h-8 font-bold ${
                current === step ? "bg-[#558F69] text-white" : ""
              }`}
            >
              {index + 1}
            </div>
            <p className="text-xs text-center absolute top-9 font-medium lg:text-nowrap">{TourSteps[step]}</p>
          </div>
          {index !== steps.length - 1 && (
            <div className="border-b-2 w-16 sm:w-1/4 bg-gray-400 border-dotted hidden lg:block"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
