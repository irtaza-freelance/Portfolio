import React from "react";
import logo from "../../assets/logo.png";
function hero() {
  return (
    <div>
      <div>
        <div className="flex flex-col  justify-center items-center gap-8">
          <img src={logo} alt="" className="w-32 rounded-full mt-18" />
          <h1 className="text-white text-center w-[52%] text-[43px]">
            <span className="bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent font-bold">
              I'm Muhammad Irtaza,
            </span>{" "}
            Frontend Developer based in Pakistan.
          </h1>
          <p className="text-white font-medium">
            I'm a fontend developer from HYD, Pakistan with 2 years experience.
          </p>
          <div className="flex gap-7">
            <button
              className="bg-linear-to-r from-pink-500 text-white to-purple-600 p-2 px-5 cursor-pointer text-sm rounded-full hover:scale-105 transition duration-300 "
            >
              My Journey
            </button>
            <button className="bg-transparent border-2 border-white p-2 px-5 cursor-pointer text-sm rounded-full hover:scale-105 hover:border-pink-500 transition duration-300 text-white">
              My Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default hero;
