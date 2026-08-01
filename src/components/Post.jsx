import React, { useState } from "react";
import dp from "../assets/db.webp";
import VideoPlayer from "./VideoPlayer";
import axios from "axios";
import { serverUrl } from "../App";
import { GoHeart, GoHeartFill } from "react-icons/go";
import {
  MdOutlineInsertComment,
  MdOutlineBookmarkBorder,
} from "react-icons/md";
import { GoBookmarkFill } from "react-icons/go";
import { IoSendSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { setPostData } from "../redux/postSlice";
import { setUserData } from "../redux/userSlice";
import FollowButton from "./FollowButton";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Post({ post }) {
  const { userData } = useSelector((state) => state.user);
  const { postData } = useSelector((state) => state.post);
  const { socket } = useSelector((state) => state.socket);


  const [showComment, setShowComment] = useState(false);
  const [message, setMessage] = useState("");
  const [showMore, setShowMore] = useState(false);
  const navigate = useNavigate()

  const dispatch = useDispatch();

  const likes = post.likes || [];
  const comments = post.comments || [];
  const saved = userData?.saved || [];

  const handleLike = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/post/like/${post._id}`, {
        withCredentials: true,
      });

      const updatedPosts = postData.map((p) =>
        p._id === post._id ? result.data : p,
      );

      dispatch(setPostData(updatedPosts));
    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/post/comment/${post._id}`,
        { message },
        { withCredentials: true },
      );

      const updatedPosts = postData.map((p) =>
        p._id === post._id ? result.data : p,
      );

      dispatch(setPostData(updatedPosts));
      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSaved = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/post/saved/${post._id}`,
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
  const handleLikePost = (updatedData) => {
    const updatedPosts = postData.map((p) =>
      p._id === updatedData.postId
        ? { ...p, likes: updatedData.likes }
        : p
    );

    dispatch(setPostData(updatedPosts));
  };

  const handleCommentedPost = (updatedData) => {
    const updatedPosts = postData.map((p) =>
      p._id === updatedData.postId
        ? { ...p, comments: updatedData.comments }
        : p
    );

    dispatch(setPostData(updatedPosts));
  };

  socket?.on("likePost", handleLikePost);
  socket?.on("commentedPost", handleCommentedPost);

  return () => {
    socket?.off("likePost", handleLikePost);
    socket?.off("commentedPost", handleCommentedPost);
  };
}, [socket, postData, dispatch]);

  return (
    <div className="w-[90%] flex flex-col gap-2.5 bg-white items-center shadow-2xl shadow-[#00000058] pb-5">
      {/* HEADER */}
      <div className="w-full h-20 flex justify-between items-center px-2.5 gap-2">
        <div className="flex justify-center items-center gap-2.5 md:gap-5" onClick={()=>navigate(`/profile/${post?.author.userName}`)}>
          <div className="w-10 h-10 md:w-15 md:h-15 border-2 border-black rounded-full overflow-hidden">
            <img
              src={(post.author && post.author.profileImage) || dp}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 font-semibold truncate">
            {post.author && post.author.userName}
          </div>
        </div>

        {userData && post.author && userData._id !== post.author._id && (
          <FollowButton
            tailwind="px-2.5 min-w-15 md:min-w-25 py-1.25 h-7.5 md:h-10 bg-black text-white rounded-2xl text-[14px] md:text-[16px] cursor-pointer shrink-0"
            targetUserId={post.author._id}
          />
        )}
      </div>

      {/* MEDIA */}
      <div className="w-[90%] flex justify-center items-center">
        {post.mediaType === "image" && (
          <img
            src={post.media}
            alt=""
            className="w-[80%] rounded-2xl object-cover"
          />
        )}

        {post.mediaType === "video" && (
          <div className="w-[80%] flex justify-center items-center">
            <VideoPlayer media={post.media} />
          </div>
        )}
      </div>

      {/* ACTIONS */}
      <div className="w-full h-15 flex justify-between items-center px-5 mt-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.25">
            {!post.likes.includes(userData?._id) ? (
              <GoHeart
                className="w-6.25 h-6.25 cursor-pointer"
                onClick={handleLike}
              />
            ) : (
              <GoHeartFill
                className="w-6.25 h-6.25 text-red-600 cursor-pointer"
                onClick={handleLike}
              />
            )}

            <span>{likes.length}</span>
          </div>

          <div
            className="flex items-center gap-1.25 cursor-pointer"
            onClick={() => setShowComment(!showComment)}
          >
            <MdOutlineInsertComment className="w-6.25 h-6.25" />
            <span>{comments.length}</span>
          </div>
        </div>

        <div onClick={handleSaved}>
          {!saved?.some((item) => item._id === post._id) ? (
            <MdOutlineBookmarkBorder className="w-6.25 h-6.25 cursor-pointer" />
          ) : (
            <GoBookmarkFill className="w-6.25 h-6.25 cursor-pointer" />
          )}
        </div>
      </div>

      {/* CAPTION (FIXED + READ MORE) */}
      {post.caption && (
        <div className="w-full px-5 flex gap-2 items-start">
          <span className="font-semibold shrink-0">
            {post.author?.userName}
          </span>

          <div className="whitespace-pre-wrap wrap-break-word">
            {showMore || post.caption.length <= 30
              ? post.caption
              : post.caption.slice(0, 30) + "..."}

            {post.caption.length > 80 && (
              <span
                onClick={() => setShowMore(!showMore)}
                className="text-gray-500 ml-2 cursor-pointer"
              >
                {showMore ? "show less" : "read more"}
              </span>
            )}
          </div>
        </div>
      )}

      {/* COMMENTS */}
      {showComment && (
        <div className="w-full flex flex-col gap-7.5 pb-5">
          <div className="w-full h-20 flex items-center justify-between px-5 relative">
            <div className="w-10 h-10 md:w-15 md:h-15 border-2 border-black rounded-full overflow-hidden">
              <img
                src={(userData && userData.profileImage) || dp}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <input
              type="text"
              className="px-2.5 border-b-2 border-b-gray-500 w-[90%] outline-none h-10"
              placeholder="Write comment..."
              onChange={(e) => setMessage(e.target.value)}
              value={message}
            />

            <button
              className="absolute right-5 cursor-pointer"
              onClick={handleComment}
            >
              <IoSendSharp className="w-6.25 h-6.25" />
            </button>
          </div>

          <div className="w-full max-h-75 overflow-auto">
            {comments.map((com, index) => (
              <div
                key={index}
                className="w-full px-5 py-5 flex items-center gap-5 border-b-2 border-b-gray-200"
              >
                <div className="w-10 h-10 md:w-15 md:h-15 border-2 border-black rounded-full overflow-hidden">
                  <img
                    src={(com.author && com.author.profileImage) || dp}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>{com.message}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;
