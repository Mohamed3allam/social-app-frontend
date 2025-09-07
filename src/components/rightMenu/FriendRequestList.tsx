"use client"

import Image from 'next/image'
import { FollowRequest, User } from '@prisma/client'
import { useOptimistic, useState } from 'react'
import { acceptFollowRequest, declineFollowRequest } from '@/lib/actions'
type RequestWithUser = FollowRequest & {
    sender: User
}

const FriendRequestList = ({ requests }: { requests: RequestWithUser[] }) => {
    const [requestState, setRequestState] = useState(requests)

    const accept = async (requestId: number, userId: string) => {
        removeOptimisticRequests(requestId)
        try {
            await acceptFollowRequest(userId)
            setRequestState(prev => prev.filter((req => req.id !== requestId)))
        } catch (error) {
            console.log(error)
        }
    }
    const decline = async (requestId: number, userId: string) => {
        removeOptimisticRequests(requestId)
        try {
            await declineFollowRequest(userId)
            setRequestState(prev => prev.filter((req => req.id !== requestId)))
        } catch (error) {
            console.log(error)
        }
    }

    const [optimisticRequests, removeOptimisticRequests] = useOptimistic(
        requestState,
        (state, value: number) => state.filter((req) => req.id !== value)
    )
    return (
        <>
            {
                optimisticRequests.map((request) => (
                    <div className="flex items-center justify-between" key={request.id}>
                        <div className="flex items-center gap-4 ">
                            <Image
                                src={request.sender.avatar || "/noAvatar.png"}
                                alt=''
                                className='w-10 h-10 rounded-full object-cover'
                                width={40}
                                height={40}
                            />
                            <span>
                                {request.sender.name && request.sender.surname
                                    ? request.sender.name + " " + request.sender.surname
                                    : request.sender.username}
                            </span>
                        </div>
                        <div className="flex gap-3 justify-end">
                            <form action={() => accept(request.id, request.sender.id)}>
                                <button>
                                    <Image
                                        src="/accept.png"
                                        alt=''
                                        className='cursor-pointer'
                                        width={20}
                                        height={20}
                                    />
                                </button>
                            </form>
                            <form action={() => decline(request.id, request.sender.id)}>
                                <button>
                                    <Image
                                        src="/reject.png"
                                        alt=''
                                        className='cursor-pointer'
                                        width={20}
                                        height={20}
                                    />
                                </button>
                            </form>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default FriendRequestList