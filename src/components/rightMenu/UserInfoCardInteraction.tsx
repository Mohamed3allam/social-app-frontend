"use client"
import { switchBlock, switchFollow } from '@/lib/actions';
import { useState, useOptimistic } from 'react'

const UserInfoCardInteraction = ({
    userId,
    isUserBlocked,
    isFollowed,
    isFollowingRequestSent,
}: {
    userId: string;
    isUserBlocked: boolean;
    isFollowed: boolean;
    isFollowingRequestSent: boolean;
}) => {
    const [userState, setUserState] = useState({
        following: isFollowed,
        blocked: isUserBlocked,
        followingRequestSent: isFollowingRequestSent
    })

    const follow = async () => {
        switchOptimisticState("follow")
        try {
            await switchFollow(userId)
            setUserState(prev => ({
                ...prev,
                following: prev.following && false,
                followingRequestSent: !prev.following && !prev.followingRequestSent ? true : false
            }))
        } catch (error) {

        }
    }

    const block = async () => {
        switchOptimisticState("block")
        try {
            await switchBlock(userId)
            setUserState(prev => ({
                ...prev,
                blocked: !prev.blocked
            }))
        } catch (error) {
            console.log(error)
            throw Error("Something went wrong")
        }

    }

    const [optimisticState, switchOptimisticState] = useOptimistic(
        userState,
        (state, value: "follow" | "block") => value === "follow" ? {
            ...state,
            following: state.following && false,
            followingRequestSent: !state.following && !state.followingRequestSent ? true : false
        } : {
            ...state, blocked: !state.blocked
        }
    )
    return (
        <>
            <form action={follow}>
                <button className='bg-blue-500 w-full text-white text-sm rounded-md p-2'>
                    {optimisticState.following ? "Following" : optimisticState.followingRequestSent ? "Follow Request Sent" : "Follow"}
                </button>
            </form>
            <form action={block} className="self-end">
                <button>
                    <span className='text-red-500 text-xs cursor-pointer'>
                        {optimisticState.blocked ? "Unblock User" : "Block User"}
                    </span> 
                </button>
            </form>
        </>
    )
}

export default UserInfoCardInteraction