import React, { useRef, useState } from "react";
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { FiPlusSquare } from "react-icons/fi";
import VideoPlayer from "../components/VideoPlayer";
import { serverUrl } from "../App";
import axios from "axios"
import { useDispatch, useSelector } from "react-redux";
import { setPostData } from "../redux/postSlice";
import { setCurrentUserStory, setStoryData } from "../redux/storySlice";
import { setLoopData } from "../redux/loopSlice";
import { ClipLoader } from "react-spinners";
import { setUserData } from "../redux/userSlice";

function Upload() {
  const navigate = useNavigate();
  const [uploadType, setUploadType] = useState("post");
  const [frontendMedia, setFrontendMedia] = useState(null);
  const [backendMedia, setBackendMedia] = useState(null);
  const [mediaType, setMediaType] = useState("");
  const [caption, setCaption] = useState("");
  const mediaInput = useRef();
  const dispatch = useDispatch()
  const [loding,setLoding] = useState(false)
  
 const { postData } = useSelector(state=>state.post)
 const { storyData } = useSelector(state=>state.story)
  const { loopData } = useSelector(state=>state.loop)



  const handleMedia = async (e) => {
    const file = e.target.files[0];
    if (file.type.includes("image")) {
      setMediaType("image");
    } else {
      setMediaType("video");
    }
    setBackendMedia(file);
    setFrontendMedia(URL.createObjectURL(file));
  };

  const uploadPost = async () => {
    try {
      const formData = new FormData()
      formData.append("caption",caption)
      formData.append("mediaType",mediaType)
      formData.append("media",backendMedia)

      const result = await axios.post(`${serverUrl}/api/post/upload`,formData,{withCredentials:true}) 
      dispatch(setPostData([...postData,result.data]))
      setLoding(false)
      navigate("/")
    } catch (error) {
      console.log(error)
      setLoding(false)
    }
  };


    const uploadStory = async () => {
    try {
      const formData = new FormData()
      formData.append("mediaType",mediaType)
      formData.append("media",backendMedia)

      const result = await axios.post(`${serverUrl}/api/story/upload`,formData,{withCredentials:true})
      dispatch(setCurrentUserStory(result.data))
      setLoding(false)
      navigate("/")
    } catch (error) {
      console.log(error)
      setLoding(false)
    }
  };




    const uploadLoop = async () => {
    try {
      const formData = new FormData()
       formData.append("caption",caption)
      formData.append("media",backendMedia)

      const result = await axios.post(`${serverUrl}/api/loop/upload`,formData,{withCredentials:true}) 
      dispatch(setLoopData([...loopData,result.data]))
      setLoding(false)
      navigate("/")
    } catch (error) {
      console.log(error)
      setLoding(false)
    }
  };
  
  const handleUpload = () => {
    setLoding(true)
     if(uploadType === "post") {
      uploadPost()
     } else if(uploadType === "story") {
      uploadStory()
     } else {
      uploadLoop()
     }
  }


  return (
    <div className="w-full h-screen bg-black flex flex-col items-center">
      <div className="w-full h-20 flex items-center gap-5 px-5">
        <MdOutlineKeyboardBackspace
          className="text-white cursor-pointer w-6.25 h-6.25"
          onClick={() => navigate(`/`)}
        />
        <h1 className="text-white text-[20px] font-semibold">Upload Media</h1>
      </div>

      <div className="w-[90%] max-w-150 h-20 bg-[white] rounded-full flex justify-around items-center gap-3">
        <div
          className={` ${uploadType === "post" ? "bg-black shadow-2xl shadow-black text-white" : ""} w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("post")}
        >
          Post
        </div>
        <div
          className={` ${uploadType === "story" ? "bg-black shadow-2xl shadow-black text-white" : ""} w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("story")}
        >
          Story
        </div>
        <div
          className={` ${uploadType === "loop" ? "bg-black shadow-2xl shadow-black text-white" : ""} w-[28%] h-[80%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
          onClick={() => setUploadType("loop")}
        >
          Loop
        </div>
      </div>

      {!frontendMedia && (
        <div
          className="w-[80%] max-w-125 h-62.5 bg-[#0e1316] border-gray-800 border-2 flex flex-col items-center justify-center gap-2 mt-[15vh] rounded-2xl cursor-pointer hover:bg-[#353a3d]"
          onClick={() => mediaInput.current.click()}
        >
          <input type="file" accept={uploadType == "loop"?"video/*":""} hidden ref={mediaInput} onChange={handleMedia} />
          <FiPlusSquare className="text-white cursor-pointer w-6.25 h-6.25" />
          <div className="text-white text-[19px] font-semibold ">
            upload {uploadType}
          </div>
        </div>
      )}

      {frontendMedia && (
        <div className="w-[80%] max-w-125 h-62.5 flex flex-col items-center justify-center mt-[15vh]">
          {mediaType === "image" && (
            <div className="w-[80%] max-w-125 h-62.5 flex flex-col items-center justify-center">
              <img src={frontendMedia} alt="" className="h-[60%] rounded-2xl" />
              {uploadType != "story" && (
                <input
                  type="text"
                  className="w-full border-b-gray-400 border-b-2 outline-none px-2.5 py-1.25 text-white mt-5"
                  placeholder="write caption"
                  onChange={(e) => setCaption(e.target.value)}
                  value={caption}
                />
              )}
            </div>
          )}

          {mediaType === "video" && (
            <div className="w-[80%] max-w-125 h-62.5 flex flex-col items-center justify-center">
              <VideoPlayer media={frontendMedia} />
              {uploadType != "story" && (
                <input
                  type="text"
                  className="w-full border-b-gray-400 border-b-2 outline-none px-2.5 py-1.25 text-white mb-4"
                  placeholder="write caption"
                  onChange={(e) => setCaption(e.target.value)}
                  value={caption}
                />
              )}
            </div>
          )}
        </div>
      )}

      {frontendMedia && (
        <button
          className="px-2.5 w-[60%] max-w-100
        py-1.25 h-12.5 bg-white mt-5 cursor-pointer 
        rounded-2xl"
        onClick={handleUpload}
        >{loding?<ClipLoader size={30} color="black"/>:`Upload ${uploadType}`}
        </button>
      )}
    </div>
  );
}

export default Upload;
