import Image from 'next/image'
import React from 'react'
import Comments from './Comments'

const Post = ({userId}:{userId:string}) => {

    

    return (
        <div className='flex flex-col gap-4'>
            {/* USER */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Image
                        src="https://images.pexels.com/photos/26289323/pexels-photo-26289323/free-photo-of-a-man-with-tattoos-sitting-on-a-wall.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                        alt=''
                        className='w-10 h-10 rounded-full'
                        width={40}
                        height={40}
                    />
                    <div className="flex flex-col">
                        <span className='font-medium'>Mohamed Abdelrahman</span>
                        <span className='text-sm text-gray-500'>2 mins</span>
                    </div>
                </div>

                <Image
                    src="/more.png"
                    alt=''
                    width={16}
                    height={16}
                />
            </div>
            {/* DESC */}
            <div className="flex flex-col gap-4">
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                </p>
                <div className="w-full min-h-96 relative">
                    <Image
                        src="https://images.pexels.com/photos/26472012/pexels-photo-26472012/free-photo-of-fox-cub.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                        alt='image'
                        fill
                        className='object-cover rounded-md'
                    />
                </div>
            </div>
            {/* INTERACTIONS */}
            <div className="flex items-center justify-between text-sm my-4">
                <div className="flex gap-8">
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl">
                        <Image
                            src="/like.png"
                            alt='like'
                            width={16}
                            height={16}
                            className='cursor-pointer'
                        />
                        <span className='text-gray-300'>|</span>
                        <span className='text-gray-500'>123 <span className='hidden md:inline'>Likes</span></span>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl">
                        <Image
                            src="/comment.png"
                            alt='like'
                            width={16}
                            height={16}
                            className='cursor-pointer'
                        />
                        <span className='text-gray-300'>|</span>
                        <span className='text-gray-500'>123 <span className='hidden md:inline'>Comments</span></span>
                    </div>
                </div>
                <div className="">
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl">
                        <Image
                            src="/share.png"
                            alt='share'
                            width={16}
                            height={16}
                            className='cursor-pointer'
                        />
                        <span className='text-gray-300'>|</span>
                        <span className='text-gray-500'>123 <span className='hidden md:inline'>Shares</span></span>
                    </div>
                </div>
            </div>
            <Comments />
        </div>
    )
}

export default Post