import React, { useEffect, useState } from "react";
import dp from "../assets/db.webp";
import { FiPlusCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";

function StoryDp({ ProfileImage, userName, story }) {

  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);
  const {storyData, storyList} = useSelector(state=>state.story)
  const [viewed, setViewed] = useState(false)

  useEffect(() => {
    if(story?.viewers?.some((viewer) => 
      viewer?._id?.toString() === userData?._id?.toString() ||
      viewer?.toString() === userData?._id?.toString()
    )) {
      setViewed(true)
    } else {
      setViewed(false)
    }
  },[story,userData,storyList,storyData])

  const hasStory = Array.isArray(story) ? story.length > 0 : !!story;


  const handleViewers = async () => {
  if (!story?._id) return;
  try {

    const result = await axios.get(
      `${serverUrl}/api/story/view/${story._id}`,
      { withCredentials: true }
    );

    // console.log(result.data)

  } catch (error) {
    console.log(error);
  }
  }

  const handleClick = () => {

  if (!hasStory && userName === "Your Story") {

    navigate("/upload");

  } 
  
  else if (hasStory && userName === "Your Story") {

    handleViewers();

    navigate(`/story/${userData?.userName}`);

  } 
  
  else {

    handleViewers();

    navigate(`/story/${userName}`);

  }
};

  return (
    <div className="flex flex-col w-20">

      <div
        className={`w-20 h-20 ${!hasStory?null:!viewed? 
          "bg-linear-to-b from-blue-500 to-blue-950":"bg-linear-to-b from-gray-500 to-black-800"} rounded-full flex justify-center items-center relative`}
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