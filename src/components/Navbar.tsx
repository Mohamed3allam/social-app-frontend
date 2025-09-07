import Link from 'next/link'
import React from 'react'
import MobileMenu from './MobileMenu'
import { routes } from './routes'
import Image from 'next/image'
import { ClerkLoaded, ClerkLoading, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'

const Navbar = () => {
  return (
    <div className='h-24 flex items-center justify-between'>
      {/* LEFT */}
      <div className='md:hidden lg:block'>
        <Link href="" className='font-bold text-xl text-blue-600 w-[20%]'>
          ME7MAH
        </Link>
      </div>
      {/* CENTER */}
      <div className='hidden md:flex w-[55%] text-sm items-center justify-between'>
        {/* LINKS */}
        <div className='flex gap-6 text-gray-600'>
          {
            Object.values(routes).map((route) => (
              <Link href={route.link} key={route.name} className='flex items-center gap-2'>
                <Image alt={route.name} src={route.icon} width={16} height={16} className='w-4 h-4' />
                <span>{route.name}</span>
              </Link>
            ))
          }
        </div>
        <div className="hidden xl:flex p-2 bg-slate-100 items-center rounded-xl">
          <input type="text" placeholder='search...' className="bg-transparent outline-none" />
          <Image src="/search.png" alt='search' width={14} height={14} />
        </div>
      </div>
      {/* RIGHT */}
      <div className='w-[30%] flex items-center gap-4 xl:gap-8 justify-end'>
        <ClerkLoading>
          <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-500 border-solid border-current border-e-transparent align-[-0.125em] text-surface motion-reduce:animate-[spin_1.5s_linear_infinite] dark:text-white" />
        </ClerkLoading>
        <ClerkLoaded>
          <SignedIn>
            <div className="cursor-pointer">
              <Image src="/people.png" alt='people' width={24} height={24} />
            </div>
            <div className="cursor-pointer">
              <Image src="/messages.png" alt='messages' width={20} height={20} />
            </div>
            <div className="cursor-pointer">
              <Image src="/notifications.png" alt='notifications' width={20} height={20} />
            </div>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <div className="flex items-center gap-2 text-sm">
              <Image src="/noAvatar.png" alt='login' width={20} height={20} />
              <Link href="/sign-in">Login/Register</Link>
            </div>
          </SignedOut>
        </ClerkLoaded>
        <MobileMenu />
      </div>
    </div>
  )
}

export default Navbar