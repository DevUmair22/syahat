import React from 'react'
import bgImg from "./../../../assets/bgimg.png";
import profile from "./../../../assets/profile.jpg";
const ProfileBar = () => {
  return (
    <div className=" mx-auto px-1 ">
    <div className="rounded-xl w-full min-w-[415px] border flex flex-col shadow-xl ">
      <div className="h-1/3 border border-b-1">
        <div className=" relative h-1/2 w-full">
          <div>
            <img src={bgImg} className="w-full h-full bg-cover" />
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
                fill="currentColor"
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
  )
}

export default ProfileBar