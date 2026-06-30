
import logo from "../../assets/logo.png";
import user from "../../assets/user.svg";
function footer() {
 
  return (
    <div>
      <div className="mx-30 my-24 flex flex-col gap-7">
        <div className="flex justify-between ">
          <div className="text-white">
            <img src={logo} alt="" className="w-20 rounded-full mb-5" />
            <p className="text-xl max-w-96">
              I am frontend developer from Pakistan with 2+ years of experience
            </p>
          </div>
          <div className="flex items-center gap-9">
            <div
              className="text-white flex gap-8 py-3 px-7 rounded-[50px] pr-5"
              style={{ backgroundColor: "#32323B" }}
            >
              <img
                src={user}
                alt=""
                className="w-5.5 outline-none border-none bg-transparent "
              />
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                id=""
                style={{ color: "#a0a0a0" }}
                className="outline-none border-none bg-transparent"
              />
            </div>
            <button className="bg-linear-to-r from-pink-500 to-purple-600 p-4  px-10 cursor-pointer text-sm rounded-full hover:scale-105 transition duration-300 text-white">
              Subscribe
            </button>
          </div>
        </div>
        <hr className="text-white" />
        <div className="text-white flex justify-between text-lg">
          <p>2026 Irtaza Rajput. All Rights</p>
          <div className="flex gap-12">
            <p>Term of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with Me</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default footer;
