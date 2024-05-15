import { CustomButton } from "../shared/Button";
import { StepperHeader } from "../shared/StepperHeader";
import img from "./../../assets/map.png";

export const MapStep = () => {
  const steps=[
    '  Personal Information',
    'Agency Detail',
'Verification',
'Payment',
'Packages',
  ]
  return (
    <div className="bg-white p-6 lg:p-8 col-span-2 shadow-lg rounded-lg">
      {/* stepper */}
      <StepperHeader steps={steps} />
      {/* profile */}
      <div className="mt-6 flex items-center flex-col text-gray-400">
        <div className="border-2 rounded-full flex items-center justify-center w-20 h-20 bg-gray-400">
          profile
        </div>
        <p className="mt-2 text-md font-semibold text-gray-500 text-nowrap ">
          Tour Agency Detail
        </p>
      </div>
      {/* form */}
      <form className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-10">
        <div className="text-left pt-5  text-gray-500">
          <div className="">
            <label className="flex text-xs font-medium mb-1">
              Agency Name*
            </label>
            <input
              type="text"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
              placeholder="Your name here"
              required
            />
          </div>
        </div>

        <div className="text-left pt-5  text-gray-500">
          <div className="">
            <label className="flex text-xs font-medium mb-1">
              Agency Location*
            </label>
            <input
              type="text"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
              placeholder="Your address will be automatically filled"
              required
            />
          </div>
        </div>
      </form>
      <div className="h-full max-h-[144px] mt-4">
        <img src={img} className="w-full h-full" />
      </div>
      <div className="flex justify-between items-center w-full">
        <div className=" px-1 text-start my-3 flex flex-col gap-2 font-semibold">
          <p className="text-[11px] text-red-600">
            For Local Operators Select Your Residential Address
          </p>
          <p className="text-[11px] text-red-600">
            For Professional Operators Select Your Company's Address
          </p>
        </div>
        <div className="text-end">
          <CustomButton text='Next →' />
        </div>
      </div>
    </div>
  );
};
