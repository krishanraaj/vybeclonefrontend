import React from "react";
import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { RxVideo } from "react-icons/rx";
import { FiPlusSquare } from "react-icons/fi";
import dp from "../assets/db.webp"
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Nav() {
  const navigate = useNavigate()
  const { profileData, userData } = useSelector(state=>state.user)
  return (
    <div className="w-[90%] lg:w-[40%] h-20 bg-black flex justify-around items-center fixed bottom-5 rounded-full shadow-2xl shadow-[#000000] z-100">
      <div>
        <GoHomeFill className="text-white cursor-pointer w-6.25 h-6.25"/>
      </div>
      <div onClick={()=>navigate("/search")}>
        <FiSearch className="text-white cursor-pointer w-6.25 h-6.25"/>
      </div>
      <div onClick={()=>navigate("/upload")}>
        <FiPlusSquare className="text-white cursor-pointer w-6.25 h-6.25"/>
      </div>
      <div onClick={()=>navigate("/loops")}>
        <RxVideo className="text-white cursor-pointer w-7 h-7"/>
      </div>
      <div>
        <div className="w-10 h-10 border-2 border-black rounded-full cursor-pointer overflow-hidden" onClick={()=>navigate(`/profile/${userData.userName}`)}>
          <img
            src={userData?.profileImage || dp}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Nav;
