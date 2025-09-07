import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Birthdays = () => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm flex flex-col gap-4'>
            {/* TOP */}
            <div className="flex justify-between items-center font-medium">
                <span className='text-gray-500'>Birthdays</span>
            </div>
            {/* REQUESTS */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 ">
                    <Image
                        src="https://images.pexels.com/photos/17865801/pexels-photo-17865801/free-photo-of-woman-in-yellow-jacket-and-pearls.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                        alt=''
                        className='w-10 h-10 rounded-full object-cover'
                        width={40}
                        height={40}
                    />
                    <span>Wayne Burton</span>
                </div>
                <div className="flex gap-3 justify-end">
                    <button className='bg-blue-500 text-xs text-white px-2 py-1 rounded-md'>Celebrate</button>
                </div>
            </div>
            {/* UPCOMING */}
            <div className="p-4 bg-slate-100 rounded-lg flex items-center gap-4">
                <Image
                    src="/gift.png"
                    alt='birthday'
                    width={24}
                    height={24}
                />
                <Link className='flex flex-col gap-1 text-xs' href="#">
                    <span className='text-gray-700 font-semibold'>Upcoming Birthdays</span>
                    <span className='text-gray-500'>See Other 16 have upcoming birthdays</span>
                </Link>
            </div>
        </div>
    )
}

export default Birthdays