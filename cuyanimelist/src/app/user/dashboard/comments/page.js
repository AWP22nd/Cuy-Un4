import { authUserSession } from '@/libs/auth-libs'
import prisma from '@/libs/prisma'
import React from 'react'

const page = async () => {
    const user = await authUserSession()
    const comments = await prisma.comment.findMany({where: {user_email: user.user_email} })
    // console.log("~ file page.js ~ comments :", comments)

  return (
    <div className="grid sm:grid-cols-4 grid-cols-2 px-4 py-8 gap-4">
      {comments.map(comment => {
        return(
          <div key={comment.id} className="rounded-sm bg-warna-primary texxt-warna-dark p-4">
            <p className="text-sm">{comment.anime_title}</p>
            <p className="italic">{comment.comment}</p>
          </div>
        )
      })}
    </div>
  )
}

export default page