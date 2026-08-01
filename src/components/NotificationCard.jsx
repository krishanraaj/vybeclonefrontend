import React from 'react'
import db from "../assets/db.webp";


function NotificationCard({noti}) {
    // console.log("Notificationscard data",noti)
    // const mediaItem = noti.post || noti.loop;
  return (
    <div className='w-full flex justify-between items-center p-1.25  min-h-12.5 bg-gray-800 rounded-full px-2.5'>
      <div className='flex gap-2.5 items-center'>
        <div className="w-10 h-10 border-2 border-black rounded-full cursor-pointer overflow-hidden">
                  <img
                    src={noti.sender.profileImage || db}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className='flex flex-col'>
                    <h1 className='text-[16px] text-white font-semibold'>{noti.sender.userName}</h1>
                    <div className='text-[15px] text-gray-200'>{noti.message}</div>
                </div>
      </div>

      <div className="w-10 h-10 rounded-full overflow-hidden border-4 border-black">

        {noti.loop
        ?
        <video src={noti?.loop?.media} muted
        className='h-full w-full object-cover'/>
        :
        noti.post?.mediaType=="image"?
        <img src={noti.post?.media} className='h-full object-cover'/>
        :
        noti.post?
        <video src={noti.post?.media} muted loop className='h-full w-full object-cover'/>
        :
        null
        }

      </div>

    </div>
  )
}

export default NotificationCard
