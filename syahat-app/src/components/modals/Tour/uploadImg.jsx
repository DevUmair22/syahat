// src/components/TransitionsModal.js
import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import tourImg from '../../../assets/tourgallery.png'
import upload from '../../../assets/upload.png'
import photos1 from '../../../assets/photos2.png'
import photos2 from '../../../assets/photos1.png'
import done from '../../../assets/done.png'




export default function TransitionsModal({ open, handleOpen, handleClose }) {
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={open}
            onClose={handleClose}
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


                    <div className="bg-white rounded-2xl shadow-lg z-10  md:w-1/3 lg:w-2/4 flex flex-col items-center justify-center">
                        <div className='flex items-center justify-center bg-gradient-to-r from-green-900 to-lime-500 h-12 w-full rounded-t-2xl '>
                            <h2 className="  text-xl text-white font-bold">Cover Images or Videos</h2>
                        </div>
                        <div className='flex  w-full justify-end m-3  mr-10 '>
                            <button
                                className=" flex  text-white border-1  px-4 py-2 rounded-full bg-gradient-to-r from-green-900 to-lime-500"
                                onClick=""
                            >
                                <img src={upload} className=" w-5 h-5" />Upload New
                            </button>
                        </div>
                        <div className=" flex ">
                            <button
                                className="flex justify-center m-4 font-bold  text-white border-1 border px-4 py-2 rounded-lg bg-green-700"
                                onClick=""
                            >
                                <img src={photos1} className="w-5 h-5  mx-1" />Recent Photos
                            </button>
                            <button
                                className="flex m-4  text-gray-500 border-1  px-4 py-2 rounded-lg bg-gray-200"
                                onClick=""
                            >
                                <img src={photos2} className="w-5 h-5 mx-1" />Photos Albums
                            </button>
                        </div>
                        <div className='flex flex-col  bg-gray-100 rounded-md  py-5 border  w-auto  mx-2 '>
                            <div className="container px-14 ">
                                <div className=" images flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className=" images flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className="flex justify-center text-green-600"><p>see More</p></div>
                                <div className="flex font-medium py-4 text-sm "><p>Uploaded/Selected Image(s) or video(s)</p></div>
                                <div className=" images flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className="flex text-gray-300 py-4 text-xs "><p>*Videos cannot be set as Featured</p></div>

                            </div>

                        </div>
                            <button
                                className="flex items-center justify-  w-fit m-4 bg-gradient-to-r from-green-900 to-lime-500 text-white px-4 py-2 rounded-xl"
                                onClick={handleClose}
                            >
                                Done <img src={done} className="w-5 h-5 mx-1" />
                            </button>
                    </div>
                </div>
            </Fade>
        </Modal>
    );
}
