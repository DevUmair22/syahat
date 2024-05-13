import React, { useState } from 'react';
import Modelverify from '../../assets/Modelverifi.png';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) {
    return null; // Don't render the modal if it's not open
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center h-auto w-50 rounded-2xl">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onClose}
      />


      <div
        className="bg-white rounded-2xl shadow-lg z-10  md:w-2/3 lg:w-1/3 flex flex-col items-center justify-center "
      >

        {/* <button
          className="absolute top-4 right-4 text-red-600 hover:text-gray-900"
          onClick={onClose}
        >
          ✕
        </button> */}

        {/* Modal body */}
        {children}
      </div>
    </div>
  );
};


const verificationComponent = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="container mx-auto p-4">
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={openModal}
      >
        Open Modal
      </button>

      {/* Modal component */}
     
        <Modal isOpen={isModalOpen} onClose={closeModal}>

          <div className='bg-gradient-to-r from-green-900 to-lime-500 h-12 w-full rounded-t-2xl '>
            <h2 className="flex items-center justify-center  text-xl text-white font-bold">Verification</h2>
          </div>
          <div className='flex items-center justify-center m-4'>
            <img src={Modelverify} className=" " />
          </div>
          <div className=" p-4">

          <p className='mb-2'>You will need to verify your Account in order to publish and start the tour, however you can use social network</p>
          <p>You can also verify later by visiting Settings </p>
          </div>
          <div className='flex flex-row'>

            <button
              className="flex items-center justify-center m-4 bg-white text-gray-500 border-2 border-gray-600 px-4 py-2 rounded-xl"
              onClick={closeModal}
            >
              Verify Later
            </button>
            <button
              className="flex items-center justify-center m-4 bg-gradient-to-r from-green-900 to-lime-500 text-white px-4 py-2 rounded-xl"
              onClick=""
            >
              Verify Now
            </button>
          </div>
        </Modal>
      </div>
    // </div>
  );
};

export default verificationComponent;
