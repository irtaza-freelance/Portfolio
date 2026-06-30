import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [menu, setMenu] = useState("home");
  return (
    <div>
      <div className="flex justify-around items-center p-5 ">
        <div>
          <img src={logo} alt="" className="w-16 rounded-full" />
        </div>
        <div className="text-white">
          <ul className="flex gap-7 items-center transition duration-300">
            <li className="cursor-pointer">
              <Link to="/">
                <p onClick={() => setMenu("home")}>Home</p>
              </Link>
            </li>

            <li className="cursor-pointer">
              <Link to="/about">
                <p onClick={() => setMenu("about")}>About Me</p>
              </Link>
            </li>

            <li className="cursor-pointer">
              <Link to="/services">
                <p onClick={() => setMenu("services")}>Services</p>
              </Link>
            </li>

            <li className="cursor-pointer">
              <Link to="/mywork" onClick={() => setMenu("portfolio")}>
                Portfolio
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-white">
          <button
            onClick={() => navigate("/contact")}
            className="bg-linear-to-r from-pink-500 to-purple-600 p-2 px-5 cursor-pointer text-sm rounded-full hover:scale-105 transition duration-300"
          >
            Connect With Me
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
