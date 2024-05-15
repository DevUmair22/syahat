import React from "react";
import AppLayout from "../AppLayout";
import ProfileBar from "./Dashboard/components/ProfileBar";
import { Steps, tourStepperConfig } from "../utils/constants";
import { StepperHeader } from "../components/shared/StepperHeader";


const StepperLayout = ({ children, skipLayout }) => {
    const steps=[
        'Basic Details',
        'Tour Itenary',
    'Tour Details & Activities',
    'Tour Packages',

      ]
    if (skipLayout) return children;
    return (
      <div className="flex-grow w-full h-full mx-auto  px-4 ">
        <div className="border w-full h-full gap-2 flex flex-col rounded-lg shadow-md">
            <div className="text-[#558F69] text-[1.5rem] font-medium w-full text-center py-2 ">
                Create a new Tour
            </div>
        <StepperHeader steps={steps}/>

        {children}
        </div>
          
      </div>
    );
  }; 


const TourCreation = () => {
    const currentStep = Steps.STEP2;
    const InputBox = () => {
        return (
          <input
            type="text"
            maxLength="1"
            className="w-8  h-10 border border-gray-300 text-center text-lg focus:ring-blue-500 focus:border-blue-500 rounded"
            placeholder="0"
          />
        );
      };

  const RenderCurrentStep = () => {
    const StepperContent = tourStepperConfig[currentStep].component;
    return (
      <StepperLayout >
        <StepperContent />
      </StepperLayout>
    );
  };
  return (
    <AppLayout>

        
        <ProfileBar/>

    <div className="w-full h-full">
    <RenderCurrentStep />
    </div>
  
    </AppLayout>
  );
};

export default TourCreation;
