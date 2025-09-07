import Image from 'next/image'
import React from 'react'

const Comments = () => {
    return (
        <div className=''>
            {/* WRITE */}
            <div className="flex items-center gap-4">
                <Image
                    src="https://images.pexels.com/photos/26741655/pexels-photo-26741655/free-photo-of-black-and-white-photography-of-a-person-standing-in-the-middle-of-the-road.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                    alt=''
                    className='w-8 h-8 rounded-full'
                    width={32}
                    height={32}
                />
                <div className='flex items-center justify-between bg-slate-100 rounded-xl text-sm px-6 py-2 w-full'>
                    <input type="text" placeholder='Write a Comment...' className='bg-transparent outline-none flex-1' />
                    <Image
                        src="/emoji.png"
                        alt=''
                        width={16}
                        height={16}
                        className='cursor-pointer'
                    />
                </div>
            </div>
            {/* COMMENTS */}
            <div className="">
                {/* COMMENT */}
                <div className="flex gap-4 justify-between mt-6">
                    {/* AVATAR */}
                    <Image
                        src="https://images.pexels.com/photos/26741655/pexels-photo-26741655/free-photo-of-black-and-white-photography-of-a-person-standing-in-the-middle-of-the-road.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                        alt=''
                        className='w-10 h-10 rounded-full'
                        width={40}
                        height={40}
                    />
                    {/* DESC */}
                    <div className="flex flex-col flex-1 gap-2">
                        <span className='font-medium'>Bernice Spencer</span>
                        <p>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.
                        </p>
                        <div className="flex items-center gap-8 text-xs text-gray-500 mt-2">
                            <div className="flex items-center gap-4">
                                <Image
                                    src="/like.png"
                                    alt='more'
                                    width={12}
                                    height={12}
                                    className='cursor-pointer w-4 h-4'
                                />
                                <span className="text-gray-300">|</span>
                                <span className="text-gray-500">123 Likes</span>
                            </div>
                            <div className="">Reply</div>
                        </div>
                    </div>
                    {/* ICON */}
                    <Image
                        src="/more.png"
                        alt='more'
                        width={16}
                        height={16}
                        className='cursor-pointer w-4 h-4'
                    />
                </div>
            </div>
        </div>
    )
}

export default Comments