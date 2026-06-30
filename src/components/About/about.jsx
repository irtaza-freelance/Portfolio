import React from "react";
import reak from "../../assets/reak.jfif";
import logo from "../../assets/logo.png";
function about() {
  return (
    <div>
      <div className="flex flex-col gap-20 mx-20 mt-40">
        <div className="text-center items-center flex flex-col">
          <h1 className="text-white text-3xl font-bold relative">About Me</h1>
       
        </div>

        <div className="flex gap-20">
          <div>
            <img src={logo} alt="" className="h-78.75 rounded-sm" />
          </div>
          <div className="flex flex-col gap-20">
            <div className="text-white flex flex-col gap-2 font-medium">
              <p>I am an experienced Frontend Developer.</p>
              <p>My passion for frontend developer is not only reflect.</p>
            </div>
            <div className="flex flex-col gap-5 w-[150%]">
              <div className="text-white flex gap-12 items-center transition duration-300 hover:scale-105">
                <p className="text-lg font-medium tracking-[1px]">HTML & CSS</p>
                <hr
                  className="border-none outline-none bg-linear-to-r from-pink-500 to-purple-600 h-2.5 rounded-full"
                  style={{ width: "72%" }}
                />
              </div>
              <div className="text-white flex gap-12 items-center transition duration-300 hover:scale-105">
                <p className="text-lg font-medium tracking-[1px]">React JS</p>
                <hr
                  className="border-none outline-none bg-linear-to-r from-pink-500 to-purple-600 h-2.5 rounded-full"
                  style={{ width: "70%" }}
                />
              </div>
              <div className="text-white flex gap-12 items-center transition duration-300 hover:scale-105">
                <p className="text-lg font-medium tracking-[1px]">Bootstrap</p>
                <hr
                  className="border-none outline-none bg-linear-to-r from-pink-500 to-purple-600 h-2.5 rounded-full"
                  style={{ width: "72%" }}
                />
              </div>
              <div className="text-white flex gap-12 items-center transition duration-300 hover:scale-105">
                <p className="text-lg font-medium tracking-[1px]">Javascript</p>
                <hr
                  className="border-none outline-none bg-linear-to-r from-pink-500 to-purple-600 h-2.5 rounded-full"
                  style={{ width: "60%" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-around mb-20">
          <div className="text-white font-semibold  text-center flex flex-col gap-2.5 transition duration-300 hover:scale-115 cursor-pointer">
            <h1 className="text-3xl bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent ">
              2+
            </h1>
            <p>YEARS OF EXPERIENCE</p>
          </div>
          <hr className="text-white w-22.5 rotate-90 top-8.5 relative" />
          <div className="text-white font-semibold  text-center flex flex-col gap-2.5 transition duration-300 hover:scale-115 cursor-pointer">
            <h1 className="text-3xl bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              30+
            </h1>
            <p>PROJECT COMPLETED</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default about;
