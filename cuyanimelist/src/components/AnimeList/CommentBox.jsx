import prisma from '@/libs/prisma'
import React from 'react'

const CommentBox = async({ anime_mal_id }) => {
    const comment = await prisma.comment.findMany({where: { anime_mal_id } });
    // console.log(comment)

  return (
    <div className='grid sm:grid-cols-4 grid-cols-2 gap-4 mb-8'>
        {comment.map(comment => {
            return (
                <div key={comment.id} className="text-warna-dark bg-warna-primary p-4 rounded-sm">
                    <p>{comment.username}</p>
                    <p>{comment.comment}</p>
                </div>
            )
        })}
    </div>
  )
}

export default CommentBox
