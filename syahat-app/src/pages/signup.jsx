import Header from "../components/header.jsx";

import step1Image from "../assets/Mask group.png";

import { Steps } from "../utils/constants.ts";
import { PersonalDetailsStep } from "../components/Signup/personal-details.jsx";
import { TermsStep } from "../components/Signup/terms.jsx";
import { MapStep } from "../components/Signup/map-step.jsx";
import { OtpStep } from "../components/Signup/otp-step.jsx";
import { SuccesfulCreationStep } from "../components/Signup/succesful-creation.jsx";
import { SummaryStep } from "../components/Signup/summary-step.jsx";

const stepperConfig = {
  [Steps.STEP1]: {
    skipLayout: false,
    component: PersonalDetailsStep,
  },
  [Steps.STEP2]: {
    skipLayout: true,
    component: TermsStep,
  },
  [Steps.STEP3]: {
    skipLayout: false,
    component: MapStep,
  },
  [Steps.STEP4]: {
    skipLayout: false,
    component: OtpStep,
  },
  [Steps.STEP5]: {
    skipLayout: true,
    component: SummaryStep,
  },
  [Steps.STEP6]: {
    skipLayout: true,
    component: SuccesfulCreationStep,
  },
};

const StepperLayout = ({ children, skipLayout }) => {
  if (skipLayout) return children;
  return (
    <div className="flex-grow flex flex-col md:flex-row w-[90%] h-[80%] gap-12 my-8">
      <div className="bg-white/70 flex flex-col p-12 rounded-xl w-full md:max-w-sm">
        <div className="text-center">
          <h1 className="text-blue-600 font-semibold text-xl">
            Welcome to SIYAHET
          </h1>
          <p className="font-semibold text-lg text-white">
            Create your Tour Agency in Simple Steps
          </p>
        </div>
        <div className="flex-grow">
          <img
            src={step1Image}
            alt="Welcome"
            className="h-full object-contain max-h-[400px]"
          />
        </div>
      </div>
      {children}
    </div>
  );
};
const Signup = () => {
  const currentStep = Steps.STEP6;

  const RenderCurrentStep = () => {
    const StepperContent = stepperConfig[currentStep].component;
    const skipLayout = stepperConfig[currentStep].skipLayout;

    return (
      <StepperLayout skipLayout={skipLayout}>
        <StepperContent />
      </StepperLayout>
    );
  };

  return (
    <div className="w-full h-screen overflow-y-scroll flex flex-col items-center signupImage ">
      <Header />
      <RenderCurrentStep />
    </div>
  );
};

export default Signup;
