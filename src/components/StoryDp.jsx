import React from "react";
import dp from "../assets/db.webp";
import { FiPlusCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function StoryDp({ ProfileImage, userName, story }) {

  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);

  const hasStory = Array.isArray(story) ? story.length > 0 : !!story;

  const handleClick = () => {
    if (!story && userName === "Your Story") {
      navigate("/upload");
    } else if (story && userName === "Your Story") {
      navigate(`/story/${userData?.userName}`);
    } else {
      navigate(`/story/${userName}`)
    }
  };

  return (
    <div className="flex flex-col w-20">

      <div
        className={`w-20 h-20 ${hasStory ? "bg-linear-to-b from-blue-500 to-blue-950" : ""} rounded-full flex justify-center items-center relative`}
        onClick={handleClick}
      >

        <div className="w-17.5 h-17.5 border-2 border-black rounded-full cursor-pointer overflow-hidden">
          <img src={ProfileImage || dp} alt="" className="w-full h-full object-cover" />

          {!hasStory && userName === "Your Story" && (
            <FiPlusCircle className="text-black absolute rounded-full bottom-2 right-2.5 bg-white w-5.5 h-5.5"/>
          )}

        </div>
      </div>

      <div className="text-[14px] text-center truncate w-full text-white">
        {userName}
      </div>

    </div>
  );
}

export default StoryDp;