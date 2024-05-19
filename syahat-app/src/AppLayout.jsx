import React from 'react';
import Header from './components/header';
import more from "./assets/more.png";
import edit from "./assets/edit.png";


const AppLayout = ({ children, skipLayout }) => {
    if (skipLayout) return children;
    return (
        <div className="flex flex-col w-full h-auto justify-center items-center">
      <Header />

      <div className="flex flex-col md:flex-row w-full h-full py-8 px-4  lg:items-start lg:justify-center">
     {children}
   
      </div>
      <div className=" flex w-full justify-end pr-9">
            <div className=" flex justify-between drop-shadow-xl w-1/4 border bg-[#558F69]  px-3 pb-1 pt-2 rounded-t-lg">
              <div className=" flex justify-start">
                <p className="text-white font-bold">Chats</p>
              </div>
              <div className="flex justify-end gap-6 pr-3">
                <button className="  ">
                  <img src={edit} className="w-4 h-4 " />
                </button>
                <button className=" ">
                  <img src={more} className="w-5 h-3 " />
                </button>
              </div>
            </div>
          </div>
      </div>
    );
  };

export default AppLayout