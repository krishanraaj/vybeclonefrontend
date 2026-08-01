import React, { useEffect, useRef, useState } from "react";
import { FiVolume2 } from "react-icons/fi";
import { FiVolumeX } from "react-icons/fi";
import dp from "../assets/db.webp";
import FollowButton from "./FollowButton";
import { useDispatch, useSelector } from "react-redux";
import { GoHeart, GoHeartFill } from "react-icons/go";
import {
  MdOutlineInsertComment,
  MdOutlineBookmarkBorder,
} from "react-icons/md";
import { setLoopData } from "../redux/loopSlice";
import axios from "axios";
import { serverUrl } from "../App";
import { IoSendSharp } from "react-icons/io5";


// import { Navigate } from "react-router-dom";


function LoopCard({ loop }) {
  const videoRef = useRef();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMute, setIsMute] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const { userData } = useSelector((state) => state.user);
  const { loopData } = useSelector((state) => state.loop);
  const { socket } = useSelector((state) => state.socket);

  const [message, setMessage] = useState("")
  const dispatch = useDispatch();
  const commentRef = useRef();
  // console.log(loop)

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) {
      const percent = (video.currentTime / video.duration) * 100;
      setProgress(percent);
    }
  };

  const handleClick = () => {
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleLike = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/loop/like/${loop._id}`, {
        withCredentials: true,
      });

      const updatedLoop = result.data;

      const updatedLoops = loopData.map((p) =>
        p._id === loop._id ? updatedLoop : p,
      );

      dispatch(setLoopData(updatedLoops));
    } catch (error) {
      console.log(error);
    }
  };

  const handleLikeOnDoubleClick = () => {
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 6000);
    {
      !loop.likes?.includes(userData._id) ? handleLike() : null;
    }
  };

  const handleComment = async () => {
    try {
      const result = await axios.post(`${serverUrl}/api/loop/comment/${loop._id}`,{message}, {
        withCredentials: true,
      });

      const updatedLoop = result.data;

      const updatedLoops = loopData.map((p) =>
        p._id === loop._id ? updatedLoop : p,
      );

      dispatch(setLoopData(updatedLoops));
      setMessage("")
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = videoRef.current;
          if (!video) return;

          if (entry.isIntersecting) {
            video.play();
            setIsPlaying(false);
          } else {
            video.pause();
            setIsPlaying(true);
          }
        });
      },
      { threshold: 0.6 },
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (commentRef.current && !commentRef.current.contains(event.target)) {
        setShowComment(false);
      }
    };
    if (showComment) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showComment]);


 useEffect(() => {
  const handleLikeLoop = (updatedData) => {
    const updatedLoops = loopData.map((loop) =>
      loop._id === updatedData.loopId
        ? { ...loop, likes: updatedData.likes }
        : loop
    );

    dispatch(setLoopData(updatedLoops));
  };

  const handleCommentedLoop = (updatedData) => {
    const updatedLoops = loopData.map((loop) =>
      loop._id === updatedData.loopId
        ? { ...loop, comments: updatedData.comments }
        : loop
    );

    dispatch(setLoopData(updatedLoops));
  };

  socket?.on("likeLoop", handleLikeLoop);
  socket?.on("commentedLoop", handleCommentedLoop);

  return () => {
    socket?.off("likeLoop", handleLikeLoop);
    socket?.off("commentedLoop", handleCommentedLoop);
  };
}, [socket, loopData, dispatch]);

  return (
    <div
      className="w-full lg:w-120 h-screen flex 
    items-center justify-center border-l-2 border-r-2 
    border-gray-800 relative overflow-hidden"
    >
      {showHeart && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 heart-animation z-50">
          <GoHeartFill className="w-25 h-25 text-white drop-shadow-2xl" />
        </div>
      )}

      <div
        ref={commentRef}
        className={`absolute z-200 bottom-0 w-full h-125 p-2.5 rounded-t-4xl bg-[#0e1718] transition-transform duration-500 ease-in-out left-0 shadow-2xl shadow-black ${showComment ? "translate-y-0" : "translate-y-full"}`}
      >
        <h1 className="text-white text-[20px] text-center font-semibold py-2.5">
          Comments
        </h1>

        <div className="w-full h-87.5 overflow-y-auto flex flex-col gap-5">
          {loop.comments.length==0 && <div className="text-center
          text-white text-[20px] font-semibold mt-12.5">No Comments Yet</div>}
          {loop.comments?.map((com,index) => (
             <div className="w-full flex flex-col gap-1.25 border-b border-gray-800 justify-center pb-2.5 mt-2.5">
               <div className="flex justify-start items-center md:gap-5 gap-2.5">
                        <div className="w-7.5 h-7.5 md:w-10 md:h-10 border-2 border-black rounded-full overflow-hidden">
                          <img
                            src={com.author?.profileImage || dp}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
              
                        <div className="w-50 font-semibold text-white truncate">
                          {com.author?.userName}
                        </div>
                      </div>
                      <div className="text-white pl-15">{com.message}</div>
             </div>
          ))}
        </div>

        <div className="w-full fixed bottom-0 h-20 flex items-center justify-between px-5 py-5">
          <div className="w-7.5 h-7.5 md:w-10 md:h-10 border-2 border-black rounded-full overflow-hidden">
            <img
              src={loop.author?.profileImage || dp}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <input
            type="text"
            className="px-2.5 border-b-2 border-b-gray-500 w-[90%] outline-none h-10 text-white"
            placeholder="Write comment..."
            onChange={(e) => setMessage(e.target.value)}
            value={message}
          />

          {message && <button
            className="absolute text-white right-5 cursor-pointer"
            onClick={handleComment}
          >
            <IoSendSharp className="w-6.25 h-6.25" />
          </button>}

          
        </div>
      </div>

      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMute}
        src={loop?.media}
        className="w-full max-h-full"
        onClick={handleClick}
        onTimeUpdate={handleTimeUpdate}
        onDoubleClick={handleLikeOnDoubleClick}
      />
      <div
        className="absolute top-5 right-5 z-100"
        onClick={() => setIsMute((prev) => !prev)}
      >
        {!isMute ? (
          <FiVolume2 className="w-5 h-5 text-white font-semibold" />
        ) : (
          <FiVolumeX className="w-5 h-5 text-white font-semibold" />
        )}
      </div>
      <div className="absolute bottom-0 w-full h-1.25 bg-gray-900">
        <div
          className="w-50 h-full bg-white transition-all duration-200 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="w-full absolute h-25 bottom-2.5 p-2.5 flex flex-col gap-2.5">
        <div className="flex items-center  gap-1.25">
          <div className="w-7.5 h-7.5 md:w-10 md:h-10 border-2 border-black rounded-full overflow-hidden">
            <img
              src={(loop.author && loop.author.profileImage) || dp}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-30 font-semibold text-white truncate">
            {loop?.author?.userName}
          </div>
          <FollowButton
            targetUserId={loop.author?._id}
            tailwind={
              "px-5 py-1.25 text-white border-2 text[14px] rounded-2xl border-white cursor-pointer"
            }
          />
        </div>
        <div className="text-white px-2.5">{loop.caption}</div>

        <div className="absolute right-0 flex flex-col gap-5 text-white bottom-37.5 justify-center px-2.5">
          {/* like */}
          <div className="flex flex-col items-center cursor-pointer">
            <div>
              {!loop.likes.includes(userData?._id) && (
                <GoHeart
                  className="w-6.25 h-6.25 cursor-pointer"
                  onClick={handleLike}
                />
              )}

              {loop.likes.includes(userData?._id) && (
                <GoHeartFill
                  className="w-6.25 h-6.25 text-red-600 cursor-pointer"
                  onClick={handleLike}
                />
              )}
            </div>
            <div>{loop.likes.length}</div>
          </div>
          {/* comments */}
          <div
            className="flex flex-col items-center cursor-pointer"
            onClick={() => setShowComment(true)}
          >
            <div>
              <MdOutlineInsertComment className="w-6.25 h-6.25 cursor-pointer" />
            </div>
            <div>{loop.comments.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoopCard;
