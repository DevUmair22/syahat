// src/components/TransitionsModal.js
import {useState} from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import CustomBookingTimeModel from "../../modals/Tour/customBookingTimeModel.jsx";


import done from '../../../assets/done.png'
import edit from '../../../assets/edit2.png'



export default function PickUpPointModel({ open, handleOpen, handleClose }) {
    const [openBookingTimeModel, setOpenBookingTimeModel] = useState(false);
    const handleOpenBooking = () => setOpenBookingTimeModel(true);
    const handleCloseBooking = () => setOpenBookingTimeModel(false);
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
                <div className='container fixed inset-0 z-0 flex items-center justify-center h-auto w-full rounded-2xl'>


                    <div className="bg-white rounded-2xl shadow-lg z-10  md:w-1/3 lg:w-1/6 flex flex-col items-center justify-center">
                        <div className='flex items-center justify-center bg-gradient-to-r from-green-900 to-lime-500 h-12 w-full rounded-t-lg '>
                            <h2 className="  text-xl text-white font-normal">Set Booking Time</h2>
                        </div>
                        <div className="container">
                            <div className=" flex flex-col justify-center items-center p-2">
                                <div className="image h-16  p-3 flex justify-center items-center my-1 w-16"><img src={edit} className="w-full h-full mx-1" /></div>
                                <div className="time1 border border-green-600 rounded-full h-8 p-3 flex justify-center items-center my-1 w-44"><p className='text-green-600 text-xs '>14 Hours before Departure</p></div>
                                <div className="time2 border border-green-600 rounded-full h-8 p-3 flex justify-center items-center my-1 w-44"><p className='text-green-600 text-xs '>1 Day before Departure</p></div>
                                <div className="time3 border border-green-600 rounded-full h-8 p-3 flex justify-center items-center my-1 w-44"><p className='text-green-600 text-xs '>2 Days before Departure</p></div>
                                <div className="customer border  border-gray-400 rounded-full h-8 p-3 flex justify-center items-center my-4 w-44">
                                    <button onClick={handleOpenBooking} className='text-gray-500 text-xs'></button>Set Custom
                                    <CustomBookingTimeModel open={openBookingTimeModel} handleOpen={handleOpenBooking} handleClose={handleCloseBooking} />

                                    </div>
                            </div>
                        </div>
                        
                        
                            <button
                                className="flex items-center   w-fit m-4 bg-gradient-to-r from-green-900 to-lime-500 text-white px-4 py-2 rounded-full"
                                onClick={handleCloseBooking}
                            >
                                Set <img src={done} className="w-5 h-5 mx-1" />
                            </button>
                    </div>
                </div>
            </Fade>
        </Modal>
    );
}
