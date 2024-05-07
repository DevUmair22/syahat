import { CustomButton } from "../shared/Button";
import successImg from "./../../assets/1.png";

export const SuccesfulCreationStep = () => {
  return (
    <div className="flex justify-center items-center w-3/4 h-full">
      <div className="flex flex-col flex-wrap  lg:flex-row items-center bg-white justify-center shadow-lg h-full md:h-2/3 py-8 px-6 lg:px-10 rounded-lg gap-6 lg:gap-10">
        <div className="flex flex-col items-center justify-center text-gray-400 w-full lg:w-1/2">
          i
          <div className="border-2 rounded-full flex items-center justify-center w-20 h-20 bg-gray-400">
            Profile
          </div>
          <p className="mt-2 text-green-500 text-lg font-semibold">
            Leo Chandler
          </p>
          <div className="text-green-500 text-2xl text-center rounded-lg  px-4 py-2 font-semibold">
            Welcome "Discover Pakistan"
          </div>
          <div className="flex justify-center px-4 md:px-12 text-xs text-center">
            <p>
              Your Account is created successfully! You will need to verify your
              account in order to publish and start the tour.
            </p>
          </div>
          <div className="text-end mt-4">
            <CustomButton text="      Lets Go  →" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 w-1/3 mx-auto">
          <div className="flex col-span-2 justify-center w-full ">
            <img
              src={successImg}
              alt=""
              className="object-contain h-auto w-full lg:h-full"
            />
          </div>
          <div className=" col-span-1  ">
            <img
              src={successImg}
              alt=""
              className="object-contain h-auto w-18 "
            />

            <img
              src={successImg}
              alt=""
              className="object-contain h-auto w-26 "
            />
          </div>
        </div>
      </div></div>

  );
};
