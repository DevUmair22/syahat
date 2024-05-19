import { useState } from "react";
import Header from "../components/header";
import createTour from ".././assets/createTour.png";
import draft from ".././assets/draftTour.png";
import reqTour from ".././assets/reqTour.png";
import rejectTour from ".././assets/rejectTour.png";
import tourImg from ".././assets/tourImg.png";
import hiking from ".././assets/hiking.png";
import safari from ".././assets/safari.png";
import birdWatch from ".././assets/birdWatch.png";
import boating from ".././assets/boating.png";
import camping from ".././assets/camping.png";
import firstAidkit from ".././assets/firstAidKit.png";
import storage from ".././assets/storage.png";
import guide from ".././assets/guides.png";
import laundary from ".././assets/laundary.png";
import porterCarry from ".././assets/porterCarry.png";
import lady from ".././assets/profile.jpg";
import overView from ".././assets/overView.png";
import publish from ".././assets/publish.png";
import AppLayout from "../AppLayout";
import ProfileBar from "./Dashboard/components/ProfileBar";

const Tours = () => {
  const array = [
    {
      name: "Create New Tour",
      icon: <img src={createTour} className="w-6 md:w-10 h-6 md:h-10   " />,
      bgColor: "",
    },
    {
      count: 21,
      name: " Drafts",
      icon: <img src={draft} className="w-6 md:w-10 h-6 md:h-10   " />,
      bgColor: " bg-[#ededed]",
    },
    {
      count: 0,
      name: ` Rejected`,
      icon: <img src={rejectTour} className="w-6 md:w-10 h-6 md:h-10   " />,
      bgColor: " bg-[#FF0000]",
      text: "text-white",
    },
    {
      name: "02 Tour Requests",
      icon: <img src={reqTour} className="w-6 md:w-10 h-6 md:h-10   " />,
      bgColor: " bg-gradient-to-r from-green-800 to-lime-500 ",
      text: "text-white",
    },
  ];
  const ventures = [
    {
      name: "Hiking",
      icon: <img src={hiking} className="w-4 h-4  " />,
    },
    {
      name: "Camping",
      icon: <img src={camping} className="w-4 h-4  " />,
    },
    {
      name: "Bird Watching",
      icon: <img src={birdWatch} className="w-4 h-4  " />,
    },
    {
      name: "Boating",
      icon: <img src={boating} className="w-4 h-4  " />,
    },
    {
      name: "Safari",
      icon: <img src={safari} className="w-4 h-4  " />,
    },
  ];
  const facilities = [
    {
      name: "First Aid Fit",
      icon: <img src={firstAidkit} className="w-4 h-4  " />,
    },
    {
      name: "Storage",
      icon: <img src={storage} className="w-4 h-4  " />,
    },
    {
      name: "Guides",
      icon: <img src={guide} className="w-4 h-4  " />,
    },
    {
      name: "Laundary",
      icon: <img src={laundary} className="w-4 h-4  " />,
    },
    {
      name: "Porter Carries",
      icon: <img src={porterCarry} className="w-4 h-4  " />,
    },
  ];
  const detail = [
    {
      pickupPoint: "Hassan Abdal, Attock, Punjab",
      departure: "01 april 2020 at 08:00 AM",
      reture: "06 april 2020 (varies with respect to packages)",
      difficulty: "Intermediate",
      Boarding: "30mins before departure",
      slotsAllotted: "35",
      palces:
        "Sassi village, Haramosh Village, Mani glacier, Laila peak, Kutwal lake.(10 more places)",
      createdBy: <img src={lady} className="w-10 h-10 rounded-full " />,
      name: "Jane Doe",
      designation: "Administrator",

      // difficulty : 'Intermediate' className=''
    },
  ];
  return (
    <AppLayout>
      <ProfileBar />
      <div className="container w-full  mx-auto flex flex-col md:pr-6">
        <h1 className="text-[22px] text-black font-semibold pb-1 px-1">
          Tours
        </h1>

        <div>
          <div className="flex flex-wrap items-center justify-start gap-1 py-1">
            {array.map((item, index) => (
              <div className="mx-auto   py-1 px-2" key={index}>
                <div
                  className={`flex items-center cursor-pointer justify-start border ${
                    item.bgColor ? `border-${item.bgColor}` : "border-gray-300"
                  } text-sm md:text-md font-normal rounded-full w-40 px-4 py-2 md:min-w-[190px] h-12 md:min-h-[70px]  ${
                    item.bgColor
                  }  `}
                >
                  <div className="  pr-2">{item.icon}</div>

                  <div className={`w-3/5 ${item.text}`}>
                    {item.count}
                    {item.name}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <nav className="w-full">
            <ul className="flex flex-row flex-wrap text-sm text-[#797979] py-3 gap-8 px-4">
              <li className=" border-b border-[#80B24C] text-[#80B24C] hover:text-[#80B24C] cursor-pointer flex">
                Ready{" "}
                <div className="w-2 h-2 rounded-full ml-1 text-xs">16</div>
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer">
                In Review (9)
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer">
                Published (12)
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer">
                Boarding (5)
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer">
                Onway (2)
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer">
                Completed (15)
              </li>
              <li className="  hover:text-[#80B24C] cursor-pointer flex">
                Latest{" "}
                <div className="w-2 h-2 rounded-full bg-red-500 ml-1"></div>
              </li>
            </ul>
          </nav>

          <div className="h-24 relative md:min-h-[180px] drop-shadow-md rounded-lg">
            <img src={tourImg} className="w-full h-full" alt="Tour Image" />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black opacity-45 rounded-lg"></div>
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-start text-white p-3 w-2/6">
              <h1 className="text-left text-xl leading-6 pb-2">
                Trip to Haramosh Valley & Kutwal Lake (6D/5N)
              </h1>
              <div className="bg-[#FF0000] mb-1 text-white font-medium text-xs rounded-sm py-1 px-2">
                Booking closes on: 2 days before departure
              </div>
              <label className="text-xs">Starting From:</label>
              <h2 className="text-3xl font-bold  items-center flex">
                1,000 Rs
                <span className="text-xs ml-2 font-normal">Per Person</span>
              </h2>
              <p>*Packages Available</p>
            </div>
          </div>

          <div className=" bg-white rounded-xl mt-2 md:mt-5  py-4  border-t drop-shadow-xl px-4 md:px-8">
            <div className="flex flex-col md:flex-row flex-wrap justify-between ">
              <div className="md:left w-full mx-auto md:w-1/2 py-6">
                {detail.map((item, index) => (
                  <div
                    key={index}
                    className="text-sm md:text-md  justify-start gap-2 leading-5 flex flex-col "
                  >
                    <div className="flex font-normal text">
                      <p className="text-left font-medium px-1 min-w-36 ">
                        Pickup Point :
                      </p>{" "}
                      {item.pickupPoint}
                    </div>
                    <div className=" flex font-normal ">
                      <p className="text-left font-medium px-1 min-w-36">
                        Departure :
                      </p>
                      {item.departure}
                    </div>
                    <div className=" flex font-normal">
                      <p className="text-left font-medium pl-1 min-w-36">
                        Return :
                      </p>
                      {item.reture}
                    </div>
                    <div className=" flex font-normal ">
                      <p className="text-left font-medium px-1 min-w-36">
                        Difficulty :
                      </p>
                      <div className="text-blue-700 font-bold">
                        {item.difficulty}
                      </div>
                    </div>
                    <div className=" flex font-normal ">
                      <p className="text-left font-medium px-1 min-w-36">
                        {" "}
                        Boarding Starts:
                      </p>
                      {item.Boarding}
                    </div>
                    <div className=" flex font-normal">
                      <p className="text-left font-medium px-1 min-w-36 ">
                        {" "}
                        Slot Alloted:
                      </p>
                      <div className="text-red-600 font-bold">
                        {item.slotsAllotted}
                      </div>
                    </div>
                    <div className=" flex font-normal ">
                      <p className="text-left font-medium px-1 min-w-36 ">
                        Places:
                      </p>
                      <div className="flex flex-wrap">{item.palces}</div>
                    </div>
                    <div className=" flex py-1  items-center">
                      <p className="font-medium text-left px-1 min-w-36">
                        Created by :
                      </p>
                      <div className="flex">
                        <div className="px-1">{item.createdBy}</div>
                        <div className="flex flex-col">
                          <div className="text-base font-normal px-2">
                            {item.name}
                          </div>
                          <div className="text-xs">{item.designation}</div>
                        </div>
                      </div>
                    </div>
                    <div className=" flex py-2 items-center">
                      <p className="font-medium pl-1 pr-6">Organizers:</p>
                      <button
                        type="text"
                        placeholder=" "
                        className="border border-[#558F69] text-[#558F69] bg-gray-100 rounded-md flex justify-center items-center text-md h-9 w-full"
                      >
                        Assign +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="md:right mx-auto  md:w-1/2 w-full">
                <div className="md:pl-24 pr-2">
                  <div className="venture min-h-[110px] bg-white rounded-md border h-auto w-full mx-1 px-1 my-2">
                    <div className="heading text-lime-600 text-base px-3 pt-2">
                      <h5 className="text-[#80B24D] ">Venture(s)</h5>
                    </div>
                    <div className=" flex flex-wrap ">
                      {ventures.map((item, index) => (
                        <div className=" flex p-2 ">
                          <div className=" px-1">{item.icon}</div>
                          <div className="text-xs">{item.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="facilities min-h-[110px] bg-white rounded-md border h-auto w-full mx-1 px-1 my-2">
                    <div className="heading text-lime-600 text-base px-3 pt-2">
                      <h5 className="text-[#80B24D] ">Facilities</h5>
                    </div>
                    <div className="pt-2 flex flex-wrap ">
                      {facilities.map((item, index) => (
                        <div className=" flex p-2 ">
                          <div className=" px-1">{item.icon}</div>
                          <div className="text-xs">{item.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-row">
                    <div className="  bg-white rounded-md border p-3 w-full ml-1  my-2">
                      <p className="text-xs">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's standard dummy text ever since the 1500s,
                        when an unknown printer took a galley of type and
                        scrambled it to make a type specimen book. It has
                        survived not only five centuries, but also th
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex my-4 gap-3 px-3 justify-center md:justify-end">
              <button className=" flex items-center active:scale-95 rounded-3xl border border-[#797979] w-auto p-2 px-6 ">
                <img src={overView} className="w-6 h-6 pr-1 " />
                Overview
              </button>
              <button className="flex items-center active:scale-95 rounded-3xl border w-auto p-2 px-6 text-white bg-gradient-to-r from-[#0B6F77] to-[#9EC341] ">
                <img src={publish} className="w-6 h-6  p-1" />
                Publish
              </button>
            </div>
          </div>
        </div>
       
      </div>
    </AppLayout>
  );
};

export default Tours;
