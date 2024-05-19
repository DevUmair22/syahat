import { useState } from "react";
import Header from "../header.jsx";
import dropDown from "../../assets/dropDown.png";
import addGreenBtn from "../../assets/addGreenbtn.png";
import addGraybtn from "../../assets/addGraybtn.png";
import save from "../../assets/save.png";
import next from "../../assets/next.png";
import edit from "../../assets/edit.png";
import more from "../../assets/more.png";
import UploadImgModel from "../modals/Tour/uploadImg.jsx";
import BookingTimeModel from "../modals/Tour/bookingTimeModel.jsx";
import { CustomButton } from "../shared/Button.jsx";
const BasicDetails = () => {
  const [openImgModel, setOpenImgModel] = useState(false);
  const handleOpen = () => setOpenImgModel(true);
  const handleClose = () => setOpenImgModel(false);
  const [openBookingTimeModel, setOpenBookingTimeModel] = useState(false);
  const handleOpenBooking = () => setOpenBookingTimeModel(true);
  const handleCloseBooking = () => setOpenBookingTimeModel(false);

  return (
    <div className="container w-full   ">
      <div className=" bg-white rounded-md py-4 ">

        
            <div className="flex-wrap flex py-16 ">
              <div className="left mx-auto flex flex-col flex-wrap w-full md:w-2/5 md:pl-6">
                <div className="p-2 flex flex-col flex-wrap w-full ">
                <label className="flex text-xs">Basic Title</label>
                  <div className="flex border active:border-[#558F69] border-gray-300 rounded-lg h-10  mt-1 mb-2 w-full p-2">
                    <input
                      type="text"
                      className="h-full px-1 w-full outline-none"
                    />
                    <span className="text-gray-400 flex justify-end text-sm px-1 ">
                      0/50
                    </span>
                  </div>
                  <p className="text-xs w-full flex px-2 text-gray-500">
                    *Your tour will be represented on the network with this
                    title. Enter title clear and concise.
                  </p>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full ">
                  <label className="block text-xs ">Basic Costs</label>
                  <div className="flex border active:border-[#558F69] border-gray-300 rounded-lg h-10  mt-1 mb-2 w-full">
                    <input
                      type="text"
                      className="h-full  mx-1 w-full outline-none"
                    />
                    <span className="text-white text-center text-xs bg-[#558F69]  rounded-r-md px-4 py-3 ">
                      PKR
                    </span>
                  </div>
                </div>

                <div className="p-2 flex flex-col flex-wrap w-full  ">
                  <label className="block text-xs ">Difficulty Level</label>
                  <div className="flex border border-gray-300  rounded-lg  h-10 mt-1 mb-2 w-full ">
                    <input
                      type="text"
                      className="h-full px-1 w-full outline-none"
                    />
                         <span className="text-gray-400 flex justify-end items-center text-sm px-3 ">
                      <img
                        src={dropDown}
                        className="w-4 h-2 flex justify-center   "
                      />
                    </span>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full ">
                  <label className="block text-xs ">Total Slots</label>
                  <div className="flex border border-gray-300  rounded-lg  h-10 mt-1 mb-2 w-full ">
                    <input
                      type="text"
                      className="h-full  mx-1  w-full outline-none"
                    />
                      <span className="text-white text-center text-xs bg-[#558F69]  rounded-r-md px-4 py-3 ">
                      Tourists
                    </span>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full ">
                  <label className="block text-xs ">
                    Slots covered through single booking{" "}
                  </label>
                  <div className="flex border border-gray-300  rounded-lg  h-10 mt-1 mb-2 w-full ">
                    <input
                      type="text"
                      className="h-full  mx-1  w-full outline-none"
                    />
                      <span className="text-white text-center text-xs bg-[#558F69]  rounded-r-md px-4 py-3 ">
                          Slots
                    </span>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full  ">
                  <label className="block text-xs ">Special Notes </label>
                  <div className="flex border border-gray-300  rounded-lg  h-24 mt-1 mb-2 w-full ">
                    <input
                      type="text"
                      className="h-full  mx-1  w-full outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="right flex flex-col flex-wrap w-full md:w-2/5 mx-auto md:pr-6">
                <div className="p-2 flex flex-col flex-wrap w-full  ">
                  <label className="block text-xs ">
                    Cover Image(s) or video(s)
                  </label>
                  <div className="flex flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg py-4 w-full my-2 ">
                    <button onClick={handleOpen}>
                      {" "}
                      <img src={addGreenBtn} className="w-6 h-6   " />{" "}
                    </button>
                    <UploadImgModel
                      open={openImgModel}
                      handleOpen={handleOpen}
                      handleClose={handleClose}
                    />
                    <p className="text-[#558F69] text-base">
                      Click here to add Images/videos
                    </p>
                    <p className="text-[#558F69] text-xs">
                      *Featured image will be the main image of tour
                    </p>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full  ">
                  <label className="block text-xs ">Pickup points </label>
                  <div className="flex flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg py-4 w-full my-2 ">
                    <button>
                      <img src={addGreenBtn} className="w-6 h-6   " />
                    </button>
                    <p className="text-[#558F69] text-sm pt-2">
                      Add Pickup point(s) selected
                    </p>
                    <p className="text-[#558F69] text-xs">
                      *You can add up to 5 pickup points
                    </p>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full ">
                  <label className="block text-xs ">Booking Time</label>
                  <div className="flex flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg py-4 w-full my-2 px-4">
                    <button onClick={handleOpenBooking}>
                      <img src={addGraybtn} className="w-6 h-6   " />
                    </button>
                    <BookingTimeModel
                      open={openBookingTimeModel}
                      handleOpen={handleOpenBooking}
                      handleClose={handleCloseBooking}
                    />
                    <p className="text-gray-400 text-sm pt-2">
                      Add Pickup Points to set booking time
                    </p>
                    <p className="text-gray-400 text-xs text-center">
                      *Tourists cannot enroll in this tour after booking time
                      ends.
                    </p>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full ">
                  <label className="block text-xs ">Venture(s)</label>
                  <div className="flex flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg py-4 w-full my-2 ">
                    <button>
                      <img src={addGreenBtn} className="w-6 h-6   " />
                    </button>
                    <p className="text-[#558F69] text-sm pt-2">
                      Add Venture(s) selected
                    </p>
                  </div>
                </div>
                <div className="p-2 flex flex-col flex-wrap w-full">
                  <label className="block text-xs ">Facilities Provided</label>
                  <div className="flex flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg py-4 w-full my-2 text-sm">
                    <button>
                      <img src={addGreenBtn} className="w-6 h-6   " />
                    </button>
                    <p className="text-[#558F69] text-sm pt-2">
                      Add Facilities(s) selected
                    </p>
                  </div>
                </div>
                <div className="flex items-center py-4 gap-2 justify-end px-2">
          <button
            type="submit"
            className=" flex items-center justify-center text-sm text-gray-600 border py-2 px-5 w-fit rounded-full font-normal text-center  cursor-pointer active:scale-90 "
          >
            Save
            <img src={save} className="w-4 h-4 ml-1" />
          </button>
          <CustomButton text="Next →" />
        </div>
              </div>
            </div>


        
      </div>
    </div>
  );
};

export default BasicDetails;
