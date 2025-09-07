import React from 'react'
import FriendRequests from './FriendRequests'
import Birthdays from './Birthdays'
import Ads from '../Ads'
import UserInformationCard from './UserInformationCard'
import UserMediaCard from './UserMediaCard'
import { User } from '@prisma/client'
import { Suspense } from 'react'
import prisma from "@/lib/client"

const RightMenu = ({ user }: { user?: User }) => {
  return (
    <div className='flex flex-col gap-6'>
      {
        user ? (
          <>
            <Suspense fallback="Loading...">
              <UserInformationCard user={user} />
            </Suspense>
            <Suspense fallback="Loading...">
              <UserMediaCard user={user} />
            </Suspense>
          </>
        ) : null
      }
      <FriendRequests />
      <Birthdays />
      <Ads size='sm' />
    </div>
  )
}

export default RightMenu