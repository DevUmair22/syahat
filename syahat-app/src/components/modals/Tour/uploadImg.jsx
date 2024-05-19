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
                <div className='container inset-0 z-0 flex items-center justify-center py-6 w-full rounded-2xl'>


                    <div className="bg-white rounded-lg shadow-lg z-10 md:w-1/3 lg:w-3/5 flex flex-col h-auto items-center justify-center ">
                        <div className=' bg-[#558F69] text-center py-2 h-12 w-full rounded-t-lg  '>
                            <h2 className="  text-xl text-white">Cover Images or Videos</h2>
                        </div>
                        <div className='flex mx-auto w-full justify-end p-2 px-8'>
                            <button
                                className=" flex text-white border-1  px-4 py-2 rounded-full bg-[#558F69]"
                                onClick=""
                            >
                                <img src={upload} className=" w-5 h-5" />Upload New
                            </button>
                        </div>
                        <div className=" flex flex-wrap mx-auto ">
                            <button
                                className="flex items-center m-4 font-medium  text-white px-4 py-1 rounded-lg bg-[#558F69]"
                                onClick=""
                            >
                                <img src={photos1} className="w-5 h-5  mx-1" />Recent Photos
                            </button>
                            <button
                                  className="flex items-center m-4 font-medium  text-gray-600 px-4 py-1 rounded-lg bg-gray-200"
                                onClick=""
                            >
                                <img src={photos2} className="w-5 h-5 mx-1" />Photos Albums
                            </button>
                        </div>
                        <div className='flex w-full mx-auto px-8 h-auto overflow-y-scroll'>
                            <div className='w-full flex flex-wrap  bg-gray-100 border-2 rounded-md py-6 px-12 '>
                            <div className="container px-14 ">
                                <div className=" flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className=" flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className="flex justify-center text-sm text-green-600"><p>See More</p></div>
                                <div className="flex text-[#444444] font-medium py-2 text-sm "><p>Uploaded/Selected Image(s) and video(s)</p></div>
                                <div className=" images flex justify-between ">
                                    <img src={tourImg} className="w-24 h-24 p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />
                                    <img src={tourImg} className="w-24 h-24  p-1" />   
                                </div>
                                <div className="flex text-gray-500 py-2 text-xs "><p>*Videos cannot be set as Featured</p></div>
                              <div className='w-full flex items-center justify-center'>
                                <button
                                className="flex items-center bg-[#558F69] w-fit text-white px-4 py-1 rounded-full"
                                onClick={handleClose}
                            >
                                Done <img src={done} className="w-5 h-5 ml-1" />
                            </button>
                            </div>  
                            </div>
                            </div>
                        </div>
                     
                    </div>
                </div>
            </Fade>
        </Modal>
    );
}
