import React from "react";
import myWork_data from "../../assets/mywork";
function mywork() {
  return (
    <div>
      <div className="mx-20 my-20 flex flex-col gap-20">
        <div>
          <h1 className="text-white text-center font-black text-3xl ">
            My Latest Work
          </h1>
        </div>
        <div>
          <div className="flex justify-around">
            {myWork_data.map((work, index) => (
              <div key={index}>
                <img
                  src={work.w_img}
                  alt={work.w_name}
                  onClick={() => window.open(work.w_link, "_blank")}
                  className="w-85 transition border-transparent border-2 duration-300 hover:scale-105 hover:border-purple-500 h-52"
                />
                <p className="text-white mt-2 text-center p-4 text-xl font-bold  ">{work.w_name}</p>
              </div>
               
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default mywork;
