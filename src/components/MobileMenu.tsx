"use client"
import React, { useState } from 'react'
import { routes } from './routes'
import Link from 'next/link'

const MobileMenu = () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='md:hidden'>
            <div className='flex flex-col gap-[4.5px] cursor-pointer z-20' onClick={() => setIsOpen(prev => !prev)}>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm ${isOpen ? 'rotate-45' : ""} origin-left ease-in-out duration-500`}></div>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm ${isOpen ? 'opacity-0' : ""} ease-in-out duration-500`}></div>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm ${isOpen ? '-rotate-45' : ""} origin-left ease-in-out duration-500`}></div>
            </div>
            {
                isOpen && (
                    <div className="absolute left-0 top-24 w-full h-[calc(100vh-96px)] bg-white flex flex-col gap-8 justify-center items-center font-medium text-xl z-10">
                        {
                            Object.values(routes).map((route) => (
                                <Link href={route.link} key={route.name}>
                                    {route.name}
                                </Link>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default MobileMenu