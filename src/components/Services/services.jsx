import React from "react";
import reak from "../../assets/reak.jfif";
import servicesData from "../../assets/servicedata";
import arrow from "../../assets/arrow.svg"
function services() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-20 mx-20 my-20">
        <div className="text-center items-center flex flex-col">
          <h1 className="text-white text-3xl font-bold relative">My Services</h1>
        </div>
        <div className="grid grid-cols-3 gap-10 ">
          {servicesData.map((services, index) => {
            return (
              <div key={index} className="flex flex-col justify-center gap-5 p-7 rounded-lg border-2 border-white transition-all duration-300 ease-in-out cursor-pointer hover:bg-[linear-gradient(135deg,#00ffff55,#ff00ff55,#000000)] hover:scale-105 hover:border-[#a855f7] " >
                <h3 className="text-white text-2xl font-bold">{services.s_no}</h3>
                <h2  className="text-2xl  font-extrabold bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">{services.s_name}</h2>
                <p  className="text-white text-xl leading-10 max-w-72">{services.s_des}</p>
                <div className="flex gap-5">
                    <button  className="text-white">Read More</button>
                    <img src={arrow} alt=""className="w-6" />

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default services;
