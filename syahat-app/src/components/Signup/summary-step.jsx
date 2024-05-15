import { StepperHeader } from "../shared/StepperHeader";
import masterCardImg from "../../assets/mastercard.png";
import visaImg from "../../assets/visa.png";
import easypaisaImg from "../../assets/easypaisa.png";
import jazzcashImg from "../../assets/jazzcash.png";

export const SummaryStep = () => {
  const steps=[
    '  Personal Information',
    'Agency Detail',
'Verification',
'Payment',
'Packages',
  ]
  return (
    <div className="flex flex-col bg-white rounded-lg p-16 my-8 gap-12 items-center">
      <StepperHeader steps={steps}/>
      <div className="bg-white flex flex-col md:flex-row gap-12 rounded-xl">
        <div className="flex flex-col gap-2 min-w-[40%]">
          <h1 className="text-md font-semibold text-gray-500">
            Selected Package
          </h1>
          <div className="bg-green-500 text-white text-xs text-center rounded-lg w-fit px-2 py-1 font-semibold">
            Professional{" "}
            <span className="text-xs font-normal">For Companies</span>
          </div>

          <h1 className="text-md font-semibold text-gray-500">
            Payment Method
          </h1>

          <div className="flex gap-4 justify-start">
            <div>
              <img src={masterCardImg} className="max-w-[32px]" />
            </div>
            <div>
              <img src={visaImg} className="max-w-[32px]"/>
            </div>
            <div>
              <img src={easypaisaImg} className="max-w-[32px]"/>
            </div>
            <div>
              <img src={jazzcashImg} className="max-w-[32px]"/>
            </div>
          </div>

          <div className="w-full">
            <label className="block text-xs font-medium">Credit Card</label>
            <input
              type="text"
              className="h-8 bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="5412 9808 9879 8974"
              required
            />
          </div>

            <div className="w-full">
              <label className="block text-xs font-medium">Name</label>
              <input
                type="text"
                className="h-8 bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder="Mike"
                required
              />
            </div>
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block text-xs font-medium">
                Expiration Date
              </label>
              <input
                type="date"
                className="h-8 bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
            </div>
            <div className="w-full">
              <label className="block text-xs font-medium">CVV</label>
              <input
                type="password"
                className="h-8 bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder="891"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex-grow border border-gray-300 rounded-xl text-left w-full h-fit">
          <div className="text-green-400 text-center px-4 py-2 font-bold border-b">
            <h1 className="text-lg">Summary</h1>
          </div>
          <div className="p-4 flex flex-col gap-4 text-gray-400 text-xs">
            <div className="flex justify-between items-center">
              <p>Package</p>
              <p>Local Package</p>
            </div>
            <div className="flex justify-between items-center">
              <p>Promo code/Invite Code</p>
              <p className="text-green-400">Apply Code</p>
            </div>
            <div className="flex justify-between items-center">
              <p>Sub Total</p>
              <p>Rs. 4000</p>
            </div>
            <div className="flex justify-between items-center text-green-400">
              <p>Total budget</p>
              <p>4000 PKR</p>
            </div>
            <div className="flex justify-between">
              <button className="bg-white text-black border border-black rounded-2xl px-10 py-2">
                Cancel
              </button>
              <button className="bg-green-400 text-white rounded-2xl px-10 py-2">
                Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
