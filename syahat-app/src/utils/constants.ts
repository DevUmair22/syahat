import { MapStep } from "../components/Signup/map-step";
import { OtpStep } from "../components/Signup/otp-step";
import { PersonalDetailsStep } from "../components/Signup/personal-details";
import { SuccesfulCreationStep } from "../components/Signup/succesful-creation";
import { SummaryStep } from "../components/Signup/summary-step";
import { TermsStep } from "../components/Signup/terms";
import BasicDetails from "../components/TourCreation/basic-details";
import TourDetails from "../components/TourCreation/tour-details";
import TourItenary from "../components/TourCreation/tour-itenary";
import TourPackages from "../components/TourCreation/tour-packages";

export enum Steps {
  STEP1 = "STEP1",
  STEP2 = "STEP2",
  STEP3 = "STEP3",
  STEP4 = "STEP4",
  STEP5 = "STEP5",
  STEP6 = "STEP6",
}
export enum TourSteps {
  BASIC_DETAILS = "BASIC_DETAILS",
  TOUR_ITENERARY = "TOUR_ITENERARY",
  TOUR_DETAILS = "TOUR_DETAILS",
  TOUR_PACKAGES = "TOUR_PACKAGES",
}
export const stepperConfig = {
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

export const tourStepperConfig = {
  [TourSteps.BASIC_DETAILS]: {
    component: BasicDetails,
  },
  [TourSteps.TOUR_ITENERARY]: {
    component: TourItenary,
  },
  [TourSteps.TOUR_DETAILS]: {
    component: TourDetails,
  },
  [TourSteps.TOUR_PACKAGES]: {
    component: TourPackages,
  },
};
