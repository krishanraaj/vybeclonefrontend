import React from "react";
import logo from "../assets/logo.png";
import { FaRegHeart } from "react-icons/fa6";
import StoryDp from "./StoryDp.jsx";
import Nav from "./Nav.jsx";
import { useSelector } from "react-redux";
import Post from "./Post.jsx";

function Feed() {
  const { postData } = useSelector((state) => state.post);
  const { userData } = useSelector((state) => state.user);
  const { storyList } = useSelector((state) => state.story);

  // console.log(storyList);

  return (
    <div className="lg:w-[50%] w-full bg-black min-h-screen lg:h-screen relative lg:overflow-y-auto">

      <div className="w-full h-25 flex items-center justify-between p-5 lg:hidden">
        <img src={logo} alt="logo" className="w-20" />
        <FaRegHeart className="text-white w-6 h-6" />
      </div>

      <div className="flex w-full justify-start overflow-x-auto items-center gap-2.5 p-5">

        <StoryDp
          userName="Your Story"
          ProfileImage={userData?.profileImage}
          story={userData.story}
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