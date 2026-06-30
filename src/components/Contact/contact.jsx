import React from "react";
import reak from "../../assets/reak.jfif";
import call from "../../assets/call.svg";
import mail from "../../assets/mail.svg";
import location from "../../assets/location.svg";
import { useState } from "react";
function contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "2f641761-24ca-489c-a9e9-21f3433a9a5d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }
  };
  return (
    <div id="contact">
      <div className="flex flex-col items-center mx-20 mt-20 gap-20 justify-center">
        <div className="text-center items-center flex flex-col">
          <h1 className="text-white text-3xl font-bold relative">
            Get In Touch
          </h1>
        </div>
        <div className="flex gap-36">
          <div className="flex flex-col gap-7.5 text-white">
            <h1 className="text-6xl font-bold bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Let's Talk
            </h1>
            <p className=" text-xl leading-9">
              I'm currently available to take on new projects, so feel free to
              contact with me
            </p>
            <div className="flex flex-col gap-7 text-xl">
              <div className="text-white flex items-center gap-5">
                <img src={mail} alt="" className="w-6.25" />
                <p>irtaza.freelance7@gmail.com</p>
              </div>
              <div className="text-white flex items-center gap-5">
                <img src={call} alt="" className="w-6.25" />
                <p>03303865540</p>
              </div>
              <div className="text-white flex items-center gap-5">
                <img src={location} alt="" className="w-6.25" />
                <p>Latifabad , HYD , PAKISTAN </p>
              </div>
            </div>
          </div>
          <div className="text-white flex flex-col items-start gap-8">
            <form onSubmit={onSubmit} action="" className="flex flex-col items-start gap-4">
              <label
                htmlFor=""
                className="text-2xl font-medium"
                style={{ color: "#D8D8D8" }}
              >
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter Your Name"
                name="name"
                className="border-none w-149 p-3 rounded-sm text-lg"
                style={{ backgroundColor: "#32323c", color: "#A0A0A0" }}
              />
              <label
                htmlFor=""
                className="text-2xl font-medium"
                style={{ color: "#D8D8D8" }}
              >
                Your Email
              </label>
              <input
                type="text"
                placeholder="Enter Your Email"
                className="border-none w-149 p-3 rounded-sm text-lg"
                name="email"
                style={{ backgroundColor: "#32323c", color: "#A0A0A0" }}
              />
              <label
                htmlFor=""
                className="text-2xl font-medium"
                style={{ color: "#D8D8D8" }}
              >
                Write Your Message Here
              </label>
              <textarea
                name="message"
                rows="8"
                className="border-none w-149 p-3 rounded-sm text-lg"
                placeholder="Enter Your Message"
                style={{ backgroundColor: "#32323c", color: "#A0A0A0" }}
              ></textarea>
              <button type="submit " className="border-none rounded-[50px] bg-linear-to-r from-pink-500 to-purple-600 py-2 text-sm px-9 cursor-pointer mb-12.5 hover:scale-105 transition duration-300">Submit Now</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default contact;
