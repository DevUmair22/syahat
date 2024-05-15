import { Link } from "react-router-dom";
import { StepperHeader } from "../shared/StepperHeader";
import { CustomButton } from "../shared/Button";

export const OtpStep = () => {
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
  const steps=[
    '  Personal Information',
    'Agency Detail',
'Verification',
'Payment',
'Packages',
  ]
  return (
    <div className="bg-white p-8  shadow-lg rounded-lg">
      <StepperHeader steps={steps} />
      {/* stepper */}

      {/* form */}
      <div className="text-gray-400 flex flex-col items-start gap-3 mt-4 w-full lg:w-1/2">
        <div className="text-green-400 font-semibold text-xl">
          <h1>Verification</h1>
        </div>
        <div className="flex flex-col items-start">
          <p className="text-sm font-semibold mt-1">Email Address</p>
          <p className="text-[11px] mt-1">
            We will send you a verification code at example@gmail.com
          </p>
          <div className="flex  space-x-1 mt-2  md:justify-evenly sm:justify-around flex-wrap w-full">
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
          </div>
          <div className="flex justify-end w-full">
          <CustomButton text="Send OTP" />
          </div>
        </div>
        <div className="border-b-2 w-full bg-gray-400"></div>
        <div className="w-full flex flex-col items-start">
          <p className="text-sm font-semibold mt-1">Mobile Phone</p>
          <p className="text-[11px] mt-1">
            We will send you a verification code at +92 333 5556789
          </p>
          <div className="flex  space-x-1 mt-2  md:justify-evenly sm:justify-around flex-wrap w-full">
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
            <InputBox />
          </div>
          <div className="flex justify-end w-full mt-2">
            <CustomButton text="Send OTP" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 mt-4 text-start">
        <p className="text-[11px] text-gray-400">
          Not Your Email Address or Mobile Number?
          <Link className="text-green-500" to="/">
            {" "}
            Click Here
          </Link>
        </p>
      </div>
    </div>
  );
};
