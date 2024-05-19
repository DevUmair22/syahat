import { useState } from 'react'
import Header from "../header.jsx";
import dropDown from "../../assets/dropDown.png";
import addGreenBtn from "../../assets/addGreenbtn.png";
import addGraybtn from "../../assets/addGraybtn.png";
import save from "../../assets/save.png";
import next from "../../assets/next.png";
import edit from "../../assets/edit.png";
import more from "../../assets/more.png";
import UploadImgModel from "../components/modals/Tour/uploadImg.jsx";
import BookingTimeModel from "../modals/Tour/bookingTimeModel.jsx";


const BasicDetails = () => {
  const [openImgModel, setOpenImgModel] = useState(false);
  const handleOpen = () => setOpenImgModel(true);
  const handleClose = () => setOpenImgModel(false);
  const [openBookingTimeModel, setOpenBookingTimeModel] = useState(false);
  const handleOpenBooking = () => setOpenBookingTimeModel(true);
  const handleCloseBooking = () => setOpenBookingTimeModel(false);

  return (
      <div className="main flex flex-col w-full h-auto justify-center items-center ">
          <Header />
          <div className="container w-2/3   ">
              <div className=" bg-white rounded-md py-4 border  ">


                  <div className="createTour     ">
                      <h1 className=" flex justify-center text-xl text-green-700 font-semibold py-4 px-1">Create a new Tour</h1>
                      <div className='py-16 px-12'>


                          {/* Stepper */}
                          <div className="flex items-center justify-evenly px-12 ">
                              <div className="relative flex items-center flex-col text-green-500">
                                  <div className="border-2 border-green-500 rounded-full flex items-center justify-center w-8 h-8 font-bold">
                                      1
                                  </div>
                                  <p className="text-xs flex justify-center w-40 py-3 absolute top-8 ">Basic Details</p>
                              </div>
                              <div className="border-b-2 w-full  border-dashed hidden lg:block"></div>
                              <div className="relative flex items-center flex-col ">
                                  <div className="border-2 bg-gray-300 rounded-full flex items-center justify-center w-8 h-8 font-bold text-gray-400 ">
                                      2
                                  </div>
                                  <p className="text-xs flex justify-center w-40 py-3 absolute top-8 text-gray-400">Tour Itinerary</p>
                              </div>
                              <div className="border-b-2 w-full   border-dashed hidden lg:block"></div>
                              <div className="relative flex items-center flex-col ">
                                  <div class="border-2 bg-gray-300 rounded-full flex items-center justify-center w-8 h-8 font-bold text-gray-400">
                                      3
                                  </div>
                                  <p className="text-xs flex justify-center w-40 py-3 absolute top-8 text-gray-400">Tour Details & Activities</p>
                              </div>
                              <div className="border-b-2 w-full   border-dashed hidden lg:block"></div>
                              <div className="relative flex items-center flex-col ">
                                  <div className="border-2 bg-gray-300 rounded-full flex items-center justify-center w-8 h-8 font-bold text-gray-400 ">
                                      4
                                  </div>
                                  <p className="flex text-xs  justify-center w-40 py-3 absolute top-8 text-gray-400">Tour Packages</p>
                              </div>

                          </div>

                          {/* form */}
                          <div className='form flex  py-16 '>


                              <div className="left w-3/7 px-8">
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Tour Title</label>
                                      <div className="flex border border-gray-300  rounded-lg  h-10    my-2 w-96 p-2">
                                          <input
                                              type="text"
                                              className="h-full  px-1 w-80 outline-none"

                                          />
                                          <span className='text-gray-400 flex justify-end px-1 h-auto '>0/50</span>

                                      </div>
                                      <p className='text-xs w-96 px-2 text-gray-500'>*Your tour will be represented on the network with this title. Enter title clear and concise.</p>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Basic Costs</label>
                                      <div className="flex border border-gray-300  rounded-lg  h-10    my-2 w-96 ">
                                          <input
                                              type="text"
                                              className="h-full  mx-1 w-full outline-none"
                                          />
                                          <span className='text-white text-xs bg-green-700 flex justify-items-end items-center   h-full w-16 rounded-r-lg px-4 '>PKR</span>
                                      </div>
                                  </div>

                                  <div className="p-2  ">
                                      <label className="block text-xs ">Difficulty Level</label>
                                      <div className="flex border border-gray-300  rounded-lg  h-10    my-2 w-96 ">
                                          <input
                                              type="text"
                                              className="h-full  mx-1  w-full outline-none"
                                          />
                                          <span className='text-white text-xs flex justify-end items-center   h-full w-16 rounded-r-lg px-4 '>
                                              <img src={dropDown} className="w-4 h-3 flex justify-center   " />
                                          </span>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Total Slots</label>
                                      <div className="flex border border-gray-300  rounded-lg  h-10    my-2 w-96 ">
                                          <input
                                              type="text"
                                              className="h-full  mx-1  w-full outline-none"
                                          />
                                          <span className='text-white text-xs bg-green-700 flex justify-end items-center   h-full w-16 rounded-r-lg px-4 '>Tourists</span>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Slots covered through single booking </label>
                                      <div className="flex border border-gray-300  rounded-lg  h-10    my-2 w-96 ">
                                          <input
                                              type="text"
                                              className="h-full  mx-1  w-full outline-none"
                                          />
                                          <span className='text-white text-xs bg-green-700 flex justify-end items-center   h-full w-16  rounded-r-lg px-4 '>Slots</span>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Special Notes </label>
                                      <div className="flex border border-gray-300  rounded-lg  h-24    my-2 w-96 ">
                                          <input
                                              type="text"
                                              className="h-full  mx-1  w-full outline-none"
                                          />
                                      </div>
                                  </div>


                              </div>
                              <div className="right w-3/7 px-8">

                                  <div className="p-2  ">
                                      <label className="block text-xs ">Cover Image(s) or video(s)</label>
                                      <div className="flex  flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg  h-24    my-2 w-96 ">
                                          <button onClick={handleOpen}> <img src={addGreenBtn} className="w-6 h-6   " /> </button>
                                          <UploadImgModel open={openImgModel} handleOpen={handleOpen} handleClose={handleClose} />
                                          <p className='text-green-600 text-base'>Click here to add Images/videos</p>
                                          <p className='text-green-600 text-xs'>*Featured image will be the main image of tour</p>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Pickup points </label>
                                      <div className="flex  flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg  h-24    my-2 w-96 ">
                                          <button><img src={addGreenBtn} className="w-6 h-6   " /></button>
                                          <p className='text-green-600 text-base'>Add Pickup point(s) selected</p>
                                          <p className='text-green-600 text-xs'>*You can add up to 5 pickup points</p>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Booking Time</label>
                                      <div className="flex  flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg  h-24    my-2 w-96 ">
                                          <button onClick={handleOpenBooking}><img src={addGraybtn} className="w-6 h-6   " /></button>
                                          <BookingTimeModel open={openBookingTimeModel} handleOpen={handleOpenBooking} handleClose={handleCloseBooking} />
                                          <p className='text-gray-400 text-base'>Add Pickup Points to set booking time</p>
                                          <p className='text-gray-400 text-xs'>*Tourists cannot enroll in this tour after booking time ends.</p>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Venture(s)</label>
                                      <div className="flex  flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg  h-24    my-2 w-96 ">
                                          <button><img src={addGreenBtn} className="w-6 h-6   " /></button>
                                          <p className='text-green-600 text-base'>Add Venture(s) selected</p>
                                      </div>
                                  </div>
                                  <div className="p-2  ">
                                      <label className="block text-xs ">Facilities Provided</label>
                                      <div className="flex  flex-col justify-center items-center border border-dashed border-gray-400  rounded-lg  h-24    my-2 w-96 ">
                                          <button><img src={addGreenBtn} className="w-6 h-6   " /></button>
                                          <p className='text-green-600 text-base'>Add Facilities(s) selected</p>
                                      </div>
                                  </div>


                              </div>
                          </div>
                      </div>
                  </div>
                  <div className='flex mr-28  justify-end'>
                      <button className=' flex rounded-3xl border w-auto p-2 px-6 mx-4 text-sm '>Save<img src={save} className="w-5 h-5 mx-2 " /></button>
                      <button className='flex justify-center items-center rounded-3xl border w-auto p-2 px-6 mx-6 text-white bg-gradient-to-r from-green-800 to-lime-500 text-sm'>Next<img src={next} className="w-5 h-3   mx-2 " /></button>
                  </div>
              </div>
              <div className="bottom flex justify-end align-bottom mr-6">
                  <div className=" flex justify-between  h-auto w-2/6   border bg-green-700  p-3 mt-2 rounded-t-lg">
                      <div className="para flex justify-start"><p className='text-white font-extrabold'>Chats</p></div>
                      <div className="img flex justify-end">
                          <button className="para px-4 "><img src={edit} className="w-3 h-3 " /></button>
                          <button className="para px-4 "><img src={more} className="w-3 h-3 " /></button>
                      </div>
                  </div>
              </div>
          </div>

      </div >
  )
}

export default BasicDetails