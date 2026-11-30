"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

const CommentInput = ({ anime_mal_id, user_email, username, anime_title }) => {
    const [ comment, setComment ] = useState("")
    const [isCreated, setIsCreated] = useState(false)

    const router = useRouter()

    const HandleInput = (event) => {
        setComment(event.target.value)
    }

    const HandlePost = async(event) => {
        event.preventDefault()

        const data = { anime_mal_id, user_email, username, comment, anime_title }

        const response = await fetch("/api/v1/comment",
            { method: "POST",
            headers: { "Content-Type": "application/json",},
            body: JSON.stringify(data)
            })
            

        const postComment = await response.json()
            if (postComment.isCreated) {
                setIsCreated(true)
                setComment("")
                router.refresh()
            }
            return
        }

    return (
        <div className="flex flex-col gap-2">
            {isCreated && <p className="text-warna-primary">Comment sent...</p>}

            <textarea
            onChange={HandleInput} value={comment} className="w-full h-12 border-2 border-warna-accent text-l p-2 bg-warna-primary rounded"
            />
            <button onClick={HandlePost} className="w-36 py-2 px-3 bg-warna-accent rounded-sm">Post Comment</button>
        </div>
    )
}

export default CommentInput
