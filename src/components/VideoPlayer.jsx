import React, { useRef, useState, useEffect } from 'react'
import { FiVolume2 } from "react-icons/fi";
import { FiVolumeX } from "react-icons/fi";

function VideoPlayer({media}) {

    const videoTag = useRef()
    const [mute, setMute] = useState(true)
    const [isPlaying, setIsplaying] = useState(true)

    const handleClick = () => {
        if(isPlaying) {
            videoTag.current.pause()
            setIsplaying(false)
        } else {
            videoTag.current.play()
            setIsplaying(true)
        }
    }

    useEffect(() => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const video = videoTag.current;
              if (!video) return;
    
              if (entry.isIntersecting) {
                video.play();
                setIsplaying(true)
              } else {
                video.pause();
                setIsplaying(false)
              }
            });
          },
          { threshold: 0.6 }
        );
    
        if (videoTag.current) {
          observer.observe(videoTag.current);
        }
    
        return () => {
          if (videoTag.current) {
            observer.unobserve(videoTag.current);
          }
        };
      }, []);

  return (
    <div className='h-full relative cursor-pointer max-w-full  rounded-2xl overflow-hidden'>
        <video ref={videoTag} src={media} autoPlay loop muted={mute} className='h-full cursor-pointer w-full object-cover rounded-2xl' onClick={handleClick}/>

        <div className='absolute bottom-2.5 right-2.5' onClick={()=>setMute(prev=>!prev)}>
            {!mute ? <FiVolume2 className='w-5 h-5 text-white font-semibold'/> : <FiVolumeX className='w-5 h-5 text-white font-semibold'/>}
        </div>
    </div>
  )
}

export default VideoPlayer
