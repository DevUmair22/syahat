import React, { useState, useEffect } from "react";
// import Rating from '@mui/material/Rating';
import icon from "./../../assets/track-icon.png";
import team from "./../../assets/follower.png";
import Header from "./../../components/header";
import img from "./../../assets/lady.png";
import chart1 from "./../../assets/chart1.png";
import chart2 from "./../../assets/chart2.png";
import chart3 from "./../../assets/chart3.png";
import chart4 from "./../../assets/chart4.png";
import bgImg from "./../../assets/bgimg.png";
import profile from "./../../assets/profile.jpg";
import { MdArrowOutward, MdSearch } from "react-icons/md";
import { FiArrowDownRight } from "react-icons/fi";
import Table from "../../components/table";

any function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsSmall(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isSmall;
}
const Dashboard = () => {
  // const data = [
  //   {
  //     label: 'React Charts',
  //     data: [
  //       {
  //         date: new Date(),
  //         stars: 202123,
  //       }
  //       // ...
  //     ]
  //   },
  //   {
  //     label: 'React Query',
  //     data: [
  //       {
  //         date: new Date(),
  //         stars: 10234230,
  //       }
  //       // ...
  //     ]
  //   }
  // ]
  // const primaryAxis = React.useMemo(
  //   () => ({
  //     getValue: datum => datum.date,
  //   }),
  //   []
  // )

  // const secondaryAxes = React.useMemo(
  //   () => [
  //     {
  //       getValue: datum => datum.stars,
  //     },
  //   ],
  //   []
  // )
  const array = [
    {
      name: "john",
      icon: <img src={img} className="w-10 h-10 rounded-full " />,
      msg: "hello",
      count: "1",
      date: "Today",
    },
    {
      name: "john",
      icon: <img src={img} className="w-10 h-10 rounded-full " />,
      msg: "hello",
      count: "1",
      date: "Today",
    },
    {
      name: "john",
      icon: <img src={img} className="w-10 h-10 rounded-full " />,
      msg: "hello",
      count: "1",
      date: "Today",
    },
    {
      name: "john",
      icon: <img src={img} className="w-10 h-10 rounded-full " />,
      msg: "hello",
      count: "1",
      date: "Today",
    },
  ];
  const array2 = [
    {
      name: "Publish Tours",
      count: 4,
      bgColor: "bg-[#84C59A]",
    },
    {
      name: "On Going Tours",
      count: 4,
      bgColor: "bg-[#97C7F3]",
    },
    {
      name: "Promoted Tours",
      count: 4,
      bgColor: "bg-[#bca4f0]",
    },
    {
      name: "Team Members",
      count: 4,
      bgColor: "bg-[#97B1f3]",
    },
  ];
  const array3 = [
    {
      title: "New Follower 78%",
      date: "20 December - 26 December",
      icon: <MdArrowOutward />,
      textColor: "",
      count: 200,
    },
    {
      title: "Tour Booking",
      date: "20 December - 26 December",
      icon: <MdArrowOutward />,
      textColor: "",
      count: 32,
    },
    {
      title: "Revenue -8%",
      date: "20 December - 26 December",
      icon: <FiArrowDownRight />,
      textColor: "",
      count: 1200,
    },
  ];
  const array4 = [
    {
      title: "Pending Revenue",
      date: "20 December - 26 December",
      icon: <MdArrowOutward />,
      textColor: "",
      count: "12000 PKR",
      bgColor: "bg-[#bebebe]",
    },
    {
      title: "Revenue Earned",
      date: "20 December - 26 December",
      icon: <MdArrowOutward />,
      textColor: "",
      count: "12000 PKR",
      bgColor: "bg-[#7aa789]",
    },
    {
      title: "Total Revenue",
      date: "20 December - 26 December",
      icon: <FiArrowDownRight />,
      textColor: "",
      count: "12000 PKR",
      bgColor: "bg-[#72a6d7]",
    },
  ];

  // Check if the current screen is small
  const isSmallScreen = useIsSmallScreen();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <div className="flex flex-col w-full h-auto justify-center items-center">
      <Header />
      {/* <Model/> */}
      <div className="flex w-full h-full py-8 px-4  lg:items-start lg:justify-center">
        <div className="mx-auto flex  md:flex-row flex-col w-full">
          {!isSmallScreen && (
            <div className=" mx-auto px-1">
              <div className="rounded-lg border flex flex-col">
                <div className="h-1/3 border border-b-1">
                  <div className=" relative h-1/2 w-full">
                    <div>
                      <img src={bgImg} className=" " />
                    </div>
                    <div className="flex  justify-center w-full h-24  -mt-14 ">
                      <img src={profile} className="w-24 h-24 rounded-full " />
                    </div>
                  </div>
                  <div className="h-1/2 w-full flex flex-col items-center justify-center">
                    <h1 className="font-bold mt-2 text-gray-700 text-lg">
                      Discover Pakistan
                    </h1>
                    <div className="flex font-semibold py-2">
                      4.0
                      <div className="flex items-center">
                        <svg
                          className="w-4 h-4 text-yellow-300 ms-1"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 22 20"
                        >
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg
                          className="w-4 h-4 text-yellow-300 ms-1"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 22 20"
                        >
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg
                          className="w-4 h-4 text-yellow-300 ms-1"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 22 20"
                        >
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg
                          className="w-4 h-4 text-yellow-300 ms-1"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 22 20"
                        >
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg
                          className="w-4 h-4 ms-1 text-gray-300 dark:text-gray-500"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"bg-gradient-to-r from-[#0B6F77] to-[#9EC341] 
                          viewBox="0 0 22 20"
                        >
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                      </div>
                      (255)
                    </div>
                  </div>
                </div>
                <div className="h-2/3 p-2">
                  <div className="w-full py-2 px-1">
                    <div className="text-center rounded-full bg-gradient-to-r from-[#0B6F77] to-[#9EC341]  font-semibold py-1 text-white">
                      Dashboard
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 py-2">
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        feed
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Tours
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Calender
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Maps
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 py-2">
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Insights
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        AdCenter
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Accounts & Wallets{" "}
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        My Promos
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Settings
                      </div>
                    </div>
                    <div>
                      {" "}
                      <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                        Promote Agency
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 py-4 px-1">
                    <div className="border rounded-md items-center justify-center flex p-4">
                      <div className="w-2/5"></div>
                      <div className="w-3/5">
                        <h1 className="font-semibold text-xl">120</h1>
                        <p className="text-xs">Tours</p>
                      </div>
                    </div>
                    <div className="border rounded-md items-center justify-center flex p-4">
                      <div className="w-2/5"></div>
                      <div className="w-3/5">
                        <h1 className="font-semibold text-xl">150</h1>
                        <p className="text-xs">Posts</p>
                      </div>
                    </div>
                    <div className="border rounded-md items-center justify-center flex p-4">
                      <div className="w-2/5"></div>
                      <div className="w-3/5">
                        <h1 className="font-semibold text-xl">500</h1>
                        <p className="text-xs">Folowers</p>
                      </div>
                    </div>
                    <div className="border rounded-md items-center justify-center flex py-4 px-1">
                      <div className="w-2/5"></div>
                      <div className="w-3/5">
                        <h1 className="font-semibold text-xl">90%</h1>
                        <p className="text-xs">Positive Response</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Side Drawer for small screens */}
          {isSmallScreen && (
            <div className="overflow-y-auto sm:w-3/2">
              <button
                className="text-white bg-green-600 px-4 py-2 rounded"
                onClick={toggleDrawer}
              >
                Menu
              </button>

              <div
                className={`fixed inset-y-0 left-0 z-50 bg-white w-3/4 p-4 transform ${
                  isDrawerOpen ? "translate-x-0" : "-translate-x-full"
                } transition-transform duration-300 ease-in-out`}
              >
                <div className="flex justify-between items-center mb-4">
                  <button onClick={toggleDrawer} className="text-red-600">
                    Close
                  </button>
                </div>

                <div className="flex flex-col">
                  <div className="">
                    <div className="rounded-lg border flex flex-col">
                      <div className="h-1/3 border border-b-1">
                        <div className=" relative h-1/2 w-full">
                          <div>
                            <img src={bgImg} className=" " />
                          </div>
                          <div className="flex  justify-center w-full h-24 mb-10 -mt-9 ">
                            <img
                              src={profile}
                              className="w-24 h-24 rounded-full "
                            />
                          </div>
                        </div>
                        <div className="h-1/2 w-full flex items-center justify-center">
                          <h1 className="font-semibold text-lg">
                            Discover Pakistan
                          </h1>
                          <div className="flex">4.0 (255)</div>
                        </div>
                      </div>
                      <div className="h-2/3 p-2">
                        <div className="w-full py-2 px-1">
                          <div className="text-center rounded-full bg-gradient-to-r from-green-900 to-lime-500 font-semibold py-1 text-white">
                            Dashboard
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 py-2">
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              feed
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Tours
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Calender
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Maps
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 py-2">
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Insights
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              AdCenter
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Accounts & Wallets{" "}
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              My Promos
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Settings
                            </div>
                          </div>
                          <div>
                            {" "}
                            <div className="rounded-full text-center border items-center justify-center py-1 px-2">
                              Promote Agency
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 py-4 px-1">
                          <div className="border rounded-md items-center justify-center flex p-4">
                            <div className="w-2/5"></div>
                            <div className="w-3/5">
                              <h1 className="font-semibold text-xl">120</h1>
                              <p className="text-xs">Tours</p>
                            </div>
                          </div>
                          <div className="border rounded-md items-center justify-center flex p-4">
                            <div className="w-2/5"></div>
                            <div className="w-3/5">
                              <h1 className="font-semibold text-xl">150</h1>
                              <p className="text-xs">Posts</p>
                            </div>
                          </div>
                          <div className="border rounded-md items-center justify-center flex p-4">
                            <div className="w-2/5"></div>
                            <div className="w-3/5">
                              <h1 className="font-semibold text-xl">500</h1>
                              <p className="text-xs">Folowers</p>
                            </div>
                          </div>
                          <div className="border rounded-md items-center justify-center flex py-4 px-1">
                            <div className="w-2/5"></div>
                            <div className="w-3/5">
                              <h1 className="font-semibold text-xl">90%</h1>
                              <p className="text-xs">Positive Response</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className=" w-full mx-auto p-2 flex flex-col flex-wrap ">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl text-green-500 font-semibold pb-2 px-1">
                Dashboard
              </h1>
            </div>
            <div className="bg-gray-50 rounded-md px-2 border flex flex-wrap py-4 md:py-0 items-center justify-center my-1 ">
              {array2.map((item, index) => (
                <div className="flex flex-wrap mx-auto w-1/2 md:w-1/4 p-1" key={index}>
                  <div
                    className={`rounded-lg text-white flex flex-col w-full py-2 divide-y ${item.bgColor}`}
                  >
                    <div className=" h-2/5 px-1 py-1">
                      <h1 className="font-semibold text-sm md:text-md text-center mb-4 ">
                        {item.name}
                      </h1>
                    </div>
                    <div className="flex flex-wrap items-center justify-center h-4/6 text-4xl font-extrabold">
                      <img src={icon} alt="icon" className="w-10 h-10 mr-1" />
                      {item.count}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 rounded-md px-2 py-4 border flex flex-wrap items-center justify-center my-1">
              {array3.map((item, index) => (
                <div className="mx-auto w-full md:w-1/3 px-1 my-2 md:my-0 " key={index}>
                  <div className="bg-white text-green-700 py-2 w-full border rounded-md h-full min-h-[180px] divide-y">
                    <div className="h-2/6 flex flex-wrap items-center">
                      <div className="flex flex-wrap p-2 w-full">
                        <div className=" flex flex-col flex-grow flex-wrap mx-auto">
                          <h1 className="text-[16px] font-semibold ">
                            {item.title}
                          </h1>
                          <p className="text-[10px]">{item.date}</p>

                         
                        </div>
                        <span className="mx-auto text-center h-9 w-9 rounded-full border-lime-600 border flex flex-wrap items-center justify-center text-md">
                            {item.icon}
                          </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center h-4/6 text-4xl font-bold pt-4 pb-1 px-2">
                      <div className=" flex gap-2 items-center px-2 py-4">
                        <div className="border py-3 px-2 rounded-full  border-green-700">
                          <img
                            src={team}
                            className=" w-full h-full"
                            alt="icon"
                          />
                        </div>
                        <span>{item.count}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 rounded-md px-2 flex-col flex py-4 border my-1">
              <h1 className="pl-3 pb-1  ">Insights overview</h1>
              <div className=" w-full flex  ">
                <img src={chart1} className="w-1/2 h-40  " />
                <img src={chart2} className="w-1/2 h-40  " />
              </div>
              <div className=" flex items-center justify-evenly">
                <img src={chart3} className="w-auto h-52  " />
              </div>
            </div>

            <div className="bg-gray-50 rounded-md px-2 flex-col flex py-4 border my-1">
              <h1 className="text-xl font-semibold pl-2 pb-2  text-green-700">
                Your Earnings
              </h1>
              <div className=" flex items-center justify-center">
                {array4.map((item, index) => (
                  <div className="mx-auto w-1/3 px-1 " key={index}>
                    <div
                      className={`bg-white text-white py-2 border rounded-xl  divide-y ${item.bgColor}`}
                    >
                      <div className="h-2/6 flex flex-wrap items-center">
                        <div className="flex flex-col w-10/12 pl-2 pt-1 pb-2">
                          <h1 className="text-md font-semibold ">
                            {item.title}
                          </h1>
                          <p className="text-xs">{item.date}</p>
                        </div>

                        <div className=" flex  flex-wrap">
                          <div className="text-center p-1 rounded-full border-green-700 border flex text-xs">
                            {item.icon}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-start h-4/6 text-3xl font-bold pt-4 pb-1 px-2">
                        {item.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-md px-2 py-2  border flex flex-col items-left justify-center my-1">
              <h1 className="text-xl font-semibold pl-4  text-green-700">
                Daily earnings
              </h1>
              <div>
                <img src={chart4} className="w-full h-52  " />
              </div>
            </div>
            <div className="bg-gray-50 rounded-md px-2 py-2  border flex flex-col items-left justify-center my-1">
              <h1 className="text-xl font-semibold pl-4  text-green-700">
                Cash Flow
              </h1>
              <div className="px-4 py-2">
                <Table />
              </div>
            </div>
          </div>
          <div className="w-full lg:w-2/6 ">
            <div className="rounded-lg border flex flex-wrap mx-auto ">
              <div className="bg-gradient-to-r from-[#0B6F77] to-[#9EC341] text-xl font-medium px-3 py-2 flex w-full rounded-t-lg text-white">
                Chats
              </div>
              <div className="flex flex-wrap">
                <div className="flex justify-center items-center gap-1 py-2 w-full px-2 text-sm font-medium">
                  <div className="rounded-full flex border px-3 py-2 bg-gradient-to-r from-[#0B6F77] to-[#9EC341]  text-white mx-auto w-3/10 ">
                    Community
                  </div>
                  <div className="rounded-full flex border px-5 py-2   mx-auto w-3/10">
                    Tours
                  </div>
                  <div className="rounded-full flex border px-5 py-2  mx-auto w-3/10">
                    Team
                  </div>
                </div>
                <div className="flex w-full space-x-2 h-8 px-4 justify-around">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full px-3  text-gray-700 bg-white border-2 rounded-3xl focus:outline-none focus:ring-2"
                  />
                  <div className=" h-10 w-10 rounded-fully"></div>
                </div>

                <div className="py-4 px-2 flex flex-col flex-wrap gap-2 w-full">
                  {array.map((item, index) => (
                    <div
                      className="rounded-md border px-2 py-1 flex flex-wrap w-full items-center justify-center bg-gray-50"
                      key={index}
                    >
                      <div className="h-full mx-auto w-2/12 flex  items-center justify-center">
                        <div className="flex-shrink-0">{item.icon}</div>
                      </div>
                      <div className="flex flex-col gap-0 w-6/12 mx-auto">
                        <h1 className="text-md  font-semibold">{item.name}</h1>
                        <p className="text-sm text-gray-500">{item.msg}</p>
                      </div>
                      <div className="flex flex-col items-center gap-1 justify-center w-3/12">
                        <h1 className="text-xs mx-auto font-semibold">
                          {item.date}
                        </h1>
                        <div className="text-white bg-green-800 px-2 py-1 text-[10px] mx-auto rounded-full">
                          {item.count}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
