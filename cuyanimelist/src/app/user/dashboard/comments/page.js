import Header from '@/components/dashboard/Header'
import { authUserSession } from '@/libs/auth-libs'
import prisma from '@/libs/prisma'
import Link from 'next/link'
import React from 'react'

const page = async () => {
    const user = await authUserSession()
    const comments = await prisma.comment.findMany({where: {user_email: user.user_email} })
    // console.log("~ file page.js ~ comments :", comments)

  return (
    <section className="mt-4 px-4 py-4 w-full">

      <Header title={"My Comments"}/>
      <div className="grid sm:grid-cols-4 grid-cols-2 py-4 gap-4">
        {comments.map(comment => {
          return(
            <Link href={`/anime/${comment.anime_mal_id}`}
            key={comment.id} className="rounded-sm bg-warna-primary texxt-warna-dark p-4">
              <p className="text-sm">{comment.anime_title}</p>
              <p className="italic">{comment.comment}</p>
            </Link>
          )
        })}
      </div>

    </section>
  )
}

export default page
