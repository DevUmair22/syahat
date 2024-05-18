import React, { useState } from "react";
import save from "../../assets/saveIcon.png";
import naran from "../../assets/modal/naran.png";
import clouds from "../../assets/modal/clouds.png";
import map from "../../assets/modal/map.png";
import star from "../../assets/modal/star.png";
import eye from "../../assets/modal/eye.png";
import photos from "../../assets/modal/photo.png";
import { CustomButton } from "../shared/Button";
import { BasicModal } from "../shared/BasicModal";
const TourItenary = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pickups = ["Karachi", "Lahore", "Islamabad", "Multan", "Faisalabad"];
  const dropPoints = ["Karachi", "Lahore", "Islamabad", "Multan", "Faisalabad"];
  const Points = ({ array }) => {
    return (
      <div className="flex flex-wrap w-full py-4 pl-2">
        <div className="flex flex-col items-center pt-3  ">
          {array.map((index, key) => (
            <React.Fragment key={key}>
              <div className="relative flex items-center text-green-500">
                <div className="border-2 border-gray-300 rounded-full flex items-center justify-center w-3 h-3 hover:bg-gray-400"></div>
              </div>
              {/* Conditionally render the line based on index */}
              {key < array.length - 1 && (
                <div className="border-r-2 h-10 sm:h-[30px] bg-gray-300 border-dotted hidden lg:block"></div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="flex flex-col gap-2  mx-auto w-11/12 pl-1">
          {array.map((step, index) => (
            <div key={index}>
              <div className="border w-full rounded-full py-2 px-4 text-xs text-gray-500">
                {step}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  const settings = {
    isOpen: isOpen,
    setIsOpen: setIsOpen,
  };
  return (
    <div className="w-full h-full flex  mt-6 p-6 gap-4">
      <div className="border rounded-lg min-h-[800px] divide-y w-5/12 p-3">
        <div>
          <h1 className="text-sm px-3 font-normal text-[#444444]">
            Pick Up Points(s)
          </h1>
          <Points array={pickups} />
        </div>
        <div className="divide-y divide-dashed">
          <div className="px-3">
            <h1 className="text-sm font-normal text-[#444444] pt-3  ">
              Destination(s)
            </h1>
            <div className="flex items-center">
              <div className="border-2 mr-1 border-gray-300 rounded-full flex items-center justify-center w-3 h-3 hover:bg-gray-400"></div>

              <div className="border w-11/12 rounded-full py-2 px-4 my-4 h-8 text-xs text-gray-500"></div>
            </div>{" "}
          </div>
          <div className="p-3">
            <h1 className="text-sm font-normal text-[#444444] pb-4 ">
              Delays and Hazards
            </h1>
            <p className="text-xs text-gray-500  whitespaces-nowrap">
              There are currently no Hazards in your Area.
              <br />
              Road Blockages,Traffic Incidents, Flood Details will show up here.
            </p>
          </div>
        </div>
        <div>
          <h1 className="text-sm font-normal text-[#444444] py-2 px-3">
            Drop Points(s)
          </h1>
          <Points array={dropPoints} />
        </div>
      </div>
      <div className="w-full">
        <div className="w-full h-[600px] bg-contain border rounded-lg step-image  "></div>
        <div className="flex items-center py-4 gap-2 justify-end px-4">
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
      {!isOpen && (
        <BasicModal settings={settings}>
          <div className="flex w-full text-[#797979] h-full">
            <div className="flex flex-col w-5/12">
              <img src={naran} className="rounded-tl-md w-full h-1/4" />
              <div className="p-4">
                <div className="flex mb-1 ">
                  <div className="flex flex-col w-full">
                    <h1 className="pb-1 text-[#558F69] font-medium">
                      Naran <span className="text-xs">- City</span>
                    </h1>
                    <p className="text-xs">
                      Mansehra, Khyber Pakhtunkhwa
                      <br /> Pakistan
                    </p>
                  </div>
                  <div className="flex-col flex flex-wrap text-xs items-center">
                    <img src={clouds} className="w-6 h-5" />
                    <p>Cloudy</p>
                    <p>20 °C</p>
                  </div>
                </div>
                <div className="flex p-2 gap-3  items-center justify-center">
                  <div className="flex px-2 py-1 rounded-full text-xs items-center border ">
                    <div className="bg-[#797979] rounded-full  h-4 w-4 text-center text-xs mr-1 text-white">
                      +
                    </div>
                    <span>Add Destination</span>
                  </div>
                  <div className="flex px-2 py-1 rounded-full text-xs items-center border ">
                    <div className="bg-[#797979] rounded-full  h-4 w-4 text-center text-xs mr-1 text-white">
                      +
                    </div>
                    <span>Add Rest day(s)</span>
                  </div>
                </div>
                <div className="flex py-3 items-center justify-around">
                  <div className=" flex rounded-md items-center px-3 py-2 tracking-wide text-white bg-gradient-to-r from-[#0B6F77] to-[#9EC341]">
                    <img className="w-4 h-4 mr-1" src={eye} />
                    <span className="font-medium text-xs">Overview</span>
                  </div>
                  <div className="mx-auto flex rounded-md text-center border  items-center px-2 py-2  bg-[#F2F2F2] border-[#BCBCBC] text-[#797979]">
                       <img className="w-4 h-4 mr-1" src={photos} />
                    <span className="font-medium text-xs">PhotosVideos</span>
                  </div>
                  <div className=" flex rounded-md text-center border  items-center px-2 py-2  bg-[#F2F2F2] border-[#BCBCBC] text-[#797979]">
                    <img className="w-4 h-4 mr-1" src={star} />
                    <span className=" text-xs">Reviews</span>
                  </div>
                </div>
                <div className="border rounded-md p-2 text-xs">
                  <h1 className="text-[#444444] text-sm pb-1">Description</h1>
                  <p className="leading-3 pb-2">
                    Naran is a town and popular tourist destination in upper
                    Kaghan Valley in Mansehra District of Khyber Pakhtunkhwa
                    province of Pakistan. It is located 119 kilometers from
                    Mansehra city at the altitude of 2,409 meters.It is located
                    about 65 kilometers away from Babusar Top.
                  </p>

                  <h1 className="text-[#444444] text-sm pb-1">Hazards</h1>
                  <p className="leading-3 pb-2">Currently it is safe to travel, No hazards</p>

                  <h1 className="text-[#444444] text-sm pb-1">Timings</h1>
                  <p className="leading-3 pb-2"> Always Open</p>
                </div>
              </div>
            </div>
            <div className="flex w-7/12">
              <div className="flex flex-col w-full">
                <img src={map} className="w-full h-[90%]" />
                <div className="bg-white h-12 -mt-12 opacity-60 flex items-center justify-around">
                  <div className="border border-gray-400 mx-4 rounded-full  h-7 w-7 text-center text-lg  text-gray-500">
                    {"<"}
                  </div>
                  <p className="mx-auto text-sm text-gray-800">
                    13 Nearby Attractions
                  </p>
                  <div className="border border-gray-400 mx-4 rounded-full  h-7 w-7 text-center text-lg  text-gray-500">
                    {">"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BasicModal>
      )}
    </div>
  );
};

export default TourItenary;
