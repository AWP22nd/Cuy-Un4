import prisma from "@/libs/prisma"

export async function POST(request){

    const { anime_mal_id, user_email, username, comment, anime_title, rating } = await request.json()

    // Validasi: komentar minimal 3 huruf
    if (!comment || comment.trim().length < 3) {
        return Response.json({ status: 400, isCreated: false, error: "Komentar minimal 3 huruf" })
    }

    const data = { anime_mal_id, user_email, username, comment, anime_title, rating }

    const createComment = await prisma.comment.create({ data })

    if (!createComment) return Response.json({ status: 500, isCreated: false})
    else return Response.json({ status: 200, isCreated: true })
}
