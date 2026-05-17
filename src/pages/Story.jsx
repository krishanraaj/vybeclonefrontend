import axios from "axios";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setStoryData } from "../redux/storySlice";
import StoryCard from "../components/StoryCard";

function Story() {
  const { userName } = useParams();
  const dispatch = useDispatch();
  const { storyData } = useSelector(state => state.story);

  const handleStory = async () => {
      dispatch(setStoryData(null));
    try {
      const result = await axios.get(
        `${serverUrl}/api/story/getByUserName/${userName}`,
        { withCredentials: true },
      );
      dispatch(setStoryData(result?.data));

      console.log("FULL RESPONSE:", result);
      console.log("DATA:", result.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userName) {
      handleStory();
    }
  }, [userName]);

  return (
    <div className="w-full h-screen bg-black flex justify-center items-center">
      <StoryCard story={storyData} />
    </div>
  );
}

export default Story;
