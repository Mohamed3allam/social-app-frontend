import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Ads = ({ size }: { size: "sm" | "md" | "lg" }) => {
    return (
        <div className='p-4 bg-white rounded-lg shadow-md text-sm'>
            {/* TOP */}
            <div className="flex items-center justify-between text-gray-500 font-medium">
                <span>
                    Sponsored Ads
                </span>
                <Image
                    src="/more.png"
                    alt=''
                    width={16}
                    height={16}
                    className=''
                />
            </div>
            {/* BOTTOM */}
            <div className={`flex flex-col mt-4 ${size === "sm" ? "gap-2" : "gap-4"}`}>
                <div className={`relative w-full ${size === "sm" ? "h-24" : size === "md" ? "h-36" : "h-48"}`}>
                    <Image src="https://images.pexels.com/photos/18207343/pexels-photo-18207343/free-photo-of-a-car-in-a-desert.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" alt='' fill className='rounded-lg object-cover' />
                </div>
                <div className="flex items-center gap-4">
                    <Image
                        src="https://images.pexels.com/photos/18207343/pexels-photo-18207343/free-photo-of-a-car-in-a-desert.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
                        alt=''
                        width={24}
                        height={24}
                        className='rounded-full w-6 h-6 object-cover'
                    />
                    <span className='text-blue-500 font-medium'>BigChef Cars</span>
                </div>
                <p className={size === "sm" ? "text-xs" : "text-sm"}>
                    {
                        size === "sm"
                            ? "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
                            : size === "md"
                                ? "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
                                : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting."
                    }
                </p>
                <button className='bg-gray-200 text-gray-500 p-2 text-xs rounded-lg'>Learn More</button>
            </div>
        </div>
    )
}

export default Ads