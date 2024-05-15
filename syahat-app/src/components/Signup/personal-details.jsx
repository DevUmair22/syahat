import { StepperHeader } from "../shared/StepperHeader";

export const PersonalDetailsStep = () => {
  const steps=[
    '  Personal Information',
    'Agency Detail',
'Verification',
'Payment',
'Packages',
  ]
  return (
    <div className="bg-white p-6 lg:p-8 col-span-2 shadow-lg rounded-lg">
        {/* Stepper */}
        <StepperHeader steps={steps}/>

        {/* Profile */}
        <div className="mt-8 flex items-center flex-col text-gray-500">
          <div className="border-2 rounded-full flex items-center justify-center w-20 h-20 bg-gray-400">
            Profile
          </div>
          <p className="mt-2 text-sm">Upload Profile Photo</p>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-10 pt-4">
          <div className="text-left">
            <div className="pb-2">
              <label className="block text-xs font-medium">Name*</label>
              <input
                type="text"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                placeholder="Name"
                required
              />
            </div>
            <div className="pb-2">
              <label className="block text-xs font-medium">Date of Birth*</label>
              <input
                type="date"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                placeholder="Date of Birth"
                required
              />
            </div>
            <div className="pb-2">
              <label className="block text-xs font-medium">Password*</label>
              <input
                type="password"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                placeholder="Password"
                required
              />
            </div>
            <div className="pb-2">
              <label className="block text-xs font-medium">Gender*</label>
              <div className="flex items-center bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 justify-between px-3 py-2">
                <div className="flex items-center">
                  <input type="radio" className="w-4 h-4" disabled />
                  <label className="ms-2 text-xs text-gray-400">Male</label>
                </div>
                <div className="flex items-center">
                  <input type="radio" className="w-4 h-4" checked disabled />
                  <label className="ms-2 text-xs text-gray-400">Female</label>
                </div>
                <div className="flex items-center">
                  <input type="radio" className="w-4 h-4" checked disabled />
                  <label className="ms-2 text-xs text-gray-400">Others</label>
                </div>
              </div>
              <div className="mt-2 px-1 lg:px-5 text-start">
          <p className="text-[0.6rem] text-gray-400">
            Select 'Other' for another gender or if you do not want to mention your gender.
          </p>
        </div>
            </div>
          </div>

          <div className="text-left">
            <div className="pb-2">
              <label className="block text-xs font-medium">Email*</label>
              <input
                type="email"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                placeholder="Email"
                required
              />
            </div>
            <div className="pb-2">
              <label className="block text-xs font-medium">Mobile number*</label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 w-12"
                  placeholder="+92"
                  required
                />
                <input
                  type="text"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 w-full"
                  placeholder="Mobile Number"
                  required
                />
              </div>
            </div>
            <div className="pb-2">
              <label className="block text-xs font-medium">Confirm Password*</label>
              <input
                type="password"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                placeholder="Re-enter Password"
                required
              />
            </div>
            <div className="flex justify-end pt-4">
              <div className="bg-green-400 text-white text-md h-9 rounded-full font-medium text-center py-1 cursor-pointer active:scale-90 px-10">
                Next →
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

