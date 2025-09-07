"use client"

import { User } from '@prisma/client'
import Image from 'next/image'
import { useState } from 'react'

const UpdateUser = ({ user }: { user: User }) => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <span className='text-blue-500 text-xs cursor-pointer' onClick={()=> setOpen(true)}>
        Update
      </span>
      <div className={`absolute w-screen h-screen top-0 left-0 bg-black bg-opacity-65 flex items-center justify-center transition-all ${open ? "opacity-100 z-50" : "opacity-0 -z-10"}`}>
        <form action="" className='p-12 bg-white rounded-lg shadow-md flex flex-col gap-2 w-full md:w-1/2 xl:w-1/3 relative'>
          {/* TITLE */}
          <h1>Update Profile</h1>
          <div className="mt-4 text-xs text-gray-500">
            Use the navbar profile to change the avatar or name
          </div>
          {/* COVER PIC UPLOAD */}
          <div className="flex flex-col gap-4 my-4">
            <label htmlFor="">Cover Picture</label>
            <div className="flex items-center gap-2 cursor-pointer">
              <Image width={48} height={32} src={user.cover || "/noCover.png"} alt='' className='w-12 h-8 rounded-md object-cover' />
              <span className='text-xs underline text-gray-600'>Change </span>
            </div>
          </div>
          {/* WRAPPER */}
          <div className="flex flex-wrap justify-between gap-2 xl:gap-4">
            {/* INPUT */}
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>First Name</label>
              <input type="text" placeholder={user.name || "John"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>Surname</label>
              <input type="text" placeholder={user.surname || "Doe"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>Description</label>
              <input type="text" placeholder={user.description || "Im Mohamed .. Im Bla.Bla.Bla"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>City</label>
              <input type="text" placeholder={user.city || "Cairo"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>School</label>
              <input type="text" placeholder={user.school || "Ain Shams"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>Work</label>
              <input type="text" placeholder={user.work || "Apple Inc."} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="" className='text-xs text-gray-500'>Website</label>
              <input type="text" placeholder={user.website || "https://bla.com"} className='ring-1 ring-gray-300 p-[13px] rounded-md text-sm' />
            </div>
          </div>
          <button className='bg-blue-500 p-2 mt-2 rounded-md text-white'>
            Update
          </button>
          <div className='absolute top-3 right-5 text-lg cursor-pointer' onClick={()=>setOpen(false)}>X</div>
        </form>
      </div>
    </div>
  )
}

export default UpdateUser