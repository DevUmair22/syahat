// src/components/TransitionsModal.js
import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';




export default function CustomBookingTimeModel({ open, handleOpen, handleCloseBooking }) {
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={open}
            onClose={handleCloseBooking}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
                backdrop: {
                    timeout: 500,
                },
            }}
        >
            <Fade in={open}>
                <div className='container fixed inset-0 z-0 flex items-center justify-center h-auto w-auto rounded-2xl'>


                    <div className="bg-white rounded-2xl shadow-lg z-10  md:w-1/3 lg:w-2/6 flex flex-col items-center justify-center">
                        <div className='flex items-center justify-center bg-gradient-to-r from-green-900 to-lime-500 h-12 w-full rounded-t-lg '>
                            <h2 className="  text-xl text-white font-normal">Set Custom Booking Time</h2>
                        </div>
                        <div className=" w-auto rounded-md  p-5 border border-green-500 m-4 ">
                            <div className=" flex flex-row justify-center   w-fit  ">
                                <div className=" flex flex-col   rounded-md  py-5 border border-green-500 w-24  mx-2">
                                    <div className="day flex flex-col  divide-y text-green-500 w-full ">
                                        <p className='text-green-500 flex justify-center items-center p-1 mx-5'>Days</p>
                                        <p className='text-green-500 flex justify-center items-center p-1 '>0</p>
                                    </div>
                                </div>
                                <div className=" flex flex-col   rounded-md  py-5 border border-green-500 w-24  mx-2">
                                    <div className="day flex flex-col  divide-y text-green-500 w-full ">
                                        <p className='text-green-500 flex justify-center items-center p-1 mx-5'>Hours</p>
                                        <p className='text-green-500 flex justify-center items-center p-1 '>0</p>
                                    </div>
                                </div>
                                <div className=" flex flex-col   rounded-md  py-5 border border-green-500 w-24  mx-2">
                                    <div className="day flex flex-col  divide-y text-green-500 w-full ">
                                        <p className='text-green-500 flex justify-center items-center p-1 mx-5'>Minutes</p>
                                        <p className='text-green-500 flex justify-center items-center p-1 '>0</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-center items-center m-4 w-auto"><p className="flex justify-center  text-xs text-gray-400 w-72">*Cannot be less than 24 hrs and greater than 3 days from the first pickup point</p></div>
                            <button
                                className="flex items-center justify-center   w-fit m-4  bg-green-700 text-white px-4 py-2 rounded-full"
                                onClick={handleCloseBooking}
                            >
                                Set Booking time
                            </button>
                        </div>



                    </div>
                </div>
            </Fade>
        </Modal>
    );
}
