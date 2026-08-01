import React from "react";
import logo from "../assets/logo.png";
import { FaRegHeart } from "react-icons/fa6";
import StoryDp from "./StoryDp.jsx";
import Nav from "./Nav.jsx";
import { useSelector } from "react-redux";
import Post from "./Post.jsx";
import { BiMessageAltDetail } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

function Feed() {
  const { postData } = useSelector((state) => state.post);
  const { userData, notificationData } = useSelector((state) => state.user);
  const { storyList, currentUserStory } = useSelector((state) => state.story);

  const navigate = useNavigate()

  // console.log(storyList);

  return (
    <div className="lg:w-[50%] w-full bg-black min-h-screen lg:h-screen relative lg:overflow-y-auto">

      <div className="w-full h-25 flex items-center justify-between p-5 lg:hidden">
        <img src={logo} alt="logo" className="w-20" />
        <div className="flex items-center gap-2.5">
        <div className="relative" onClick={() => navigate("/notifications")}>
                  <FaRegHeart className="text-white w-6 h-6" />
                  {notificationData.length > 0 && notificationData.some((noti) => 
                  noti.isRead === false
                  ) && (<div className="w-2.5 h-2.5 bg-blue-600 rounded-full absolute top-0 -right-1.25"></div>)}
                  
                </div>
        <BiMessageAltDetail className="text-white w-6 h-6" onClick={()=>navigate("/messages")}/>
        </div>
      </div>

      <div className="flex w-full justify-start overflow-x-auto items-center gap-2.5 p-5">

        <StoryDp
          userName="Your Story"
          ProfileImage={userData?.profileImage}
          story={currentUserStory}
        />

        {storyList?.map((story) => (
          <StoryDp
            key={story?._id}
            userName={story?.author?.userName}
            ProfileImage={story?.author?.profileImage}
            story={story}
          />
        ))}

      </div>

      <div className="w-full min-h-screen flex flex-col items-center gap-5 p-2.5 pt-10 bg-white rounded-t-[60px] relative pb-30">
        <Nav />

        {postData?.map((post) => (
          <Post post={post} key={post._id} />
        ))}

      </div>

    </div>
  );
}

export default Feed;