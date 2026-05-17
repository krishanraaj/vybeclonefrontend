import React, { useEffect, useState } from "react";
import dp from "../assets/db.webp";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import VideoPlayer from "./VideoPlayer";


function StoryCard() {
  const {storyData} = useSelector(state=>state.story)
  const story = storyData?.[0];
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
  const interval = setInterval(() => {
    setProgress(prev => prev + 1);
  }, 150);

  return () => clearInterval(interval);
}, []);

useEffect(() => {
  if (progress >= 100) {
    navigate("/");
  }
}, [progress, navigate]);
  return (
    <div
      className="w-full max-w-125 h-screen border-x-2 border-gray-800
    pt-2.5 relative flex flex-col justify-center"
    >
      <div className="flex items-center gap-2.5 absolute top-7.5 px-2.5">
        <MdOutlineKeyboardBackspace
                  className="text-white cursor-pointer w-6.25 h-6.25"
                  onClick={() => navigate(`/`)}
                />
        <div className="w-7.5 h-7.5 md:w-10 md:h-10 border-2 border-black rounded-full overflow-hidden">
          <img
            src={story?.author?.profileImage || dp}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-50 font-semibold text-white truncate">
          {story?.author?.userName}
        </div>
      </div>

      <div className="w-full h-[90vh] flex justify-center items-center">
        {story?.mediaType === "image" && (
          <div className="w-[90%] flex justify-center items-center">
            <img
              src={story.media}
              alt=""
              className="w-[80%] rounded-2xl object-cover"
            />
          </div>
        )}

        {story?.mediaType === "video" && (
          <div className="w-[80%] h-[90%] flex flex-col items-center justify-center">
            <VideoPlayer media={story.media} />
          </div>
        )}
      </div>

           <div className="absolute top-2.5 w-full h-1.25 bg-gray-900">
        <div
          className="w-50 h-full bg-white transition-all duration-200 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

    </div>
  );
}

export default StoryCard;
