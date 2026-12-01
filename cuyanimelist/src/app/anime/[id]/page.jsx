import { getAnimeResponse } from "@/libs/api-libs"
import Image from "next/image"
import VideoPlayer from "@/components/Utilities/VideoPlayer"
import CollectionButton from "@/components/AnimeList/CollectionButton"
import { authUserSession } from "@/libs/auth-libs"
import prisma from "@/libs/prisma"
import CommentInput from "@/components/AnimeList/CommentInput"
import CommentBox from "@/components/AnimeList/CommentBox"

const Page = async({ params }) => {
    const { id } = await params
    const anime = await getAnimeResponse(`anime/${ id }`, "")
    // console.log(anime)
    const user = await authUserSession()
    console.log("~ file page.jsx ~ user :", user)
    const collection = await prisma.collection.findFirst({
        where: { user_email: user?.email, anime_mal_id: id}
    })
    console.log(collection)

    if (!anime?.data) {
        return <p className="text-warna-primary">Anime not found.</p>
    }

    return (
        <>
        <div className="pt-4 px-8">
            <h3 className="text-warna-primary text-2xl ">{anime.data.title} - {anime.data.year}</h3>
            {!collection && user &&
                  <CollectionButton anime_mal_id={id} user_email={user?.email} anime_image={anime.data.images.webp.image_url} anime_title={anime.data.title}/>
            }
        </div>
        <div className="pt-4 px-8 py-4 flex gap-2 text-warna-primary overflow-x-auto">
            <div className="w-36 flex flex-col justify-center items-center rounded border border-warna-primary p-1">
                <h3>LEADERBOARD</h3>
                <p>{anime.data.rank}</p>
            </div>
            <div className="w-36 flex flex-col justify-center items-center rounded border border-warna-primary p-1">
                <h3>SCORE</h3>
                <p>{anime.data.score}</p>
            </div>
            <div className="w-36 flex flex-col justify-center items-center rounded border border-warna-primary p-1">
                <h3>EPISODES</h3>
                <p>{anime.data.episodes}</p>
            </div>
            <div className="w-36 flex flex-col justify-center items-center rounded border border-warna-primary p-1">
                <h3>MEMBERS</h3>
                <p>{anime.data.members}</p>
            </div>
        </div>
        <div className="pt-4 px-8 flex sm:flex-nowrap flex-wrap gap-2 text-warna-primary">
            <Image src = {anime.data.images.webp.image_url} alt = {anime.data.images.jpg.image_url} 
            width = {250} height={250} className="w-full rounded object-cover"/>

            <p className="px-4 text-justify text-l">{anime.data.synopsis}</p>
        </div>
        <div className="px-8 py-8">
            <h3 className="text-warna-primary text-xl mb-4">Comment</h3>
            <div className="py-4">
            <CommentBox anime_mal_id={id} />
            </div>
            {user && 
            <CommentInput anime_mal_id={id} user_email={user?.email} username={user?.name} anime_title={anime.data.title}/>
            }
        </div>

        <div>
            <VideoPlayer youtubeId={anime.data.trailer.youtube_id}/>
        </div>
        </>
    )
}


export default Page
