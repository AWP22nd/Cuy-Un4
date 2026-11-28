import Image from "next/image"
import Link from "next/link"
import Header from "@/components/dashboard/Header"
import { WheelchairIcon } from "@phosphor-icons/react"
import { authUserSession } from "@/libs/auth-libs"
import prisma from "@/libs/prisma"

const Page = async() => {
    const user = await authUserSession()
    const collection = await prisma.collection.findMany({ where: { user_email: user.email } })
    console.log({ collection })

    return (
        <section className="mt-4 px-4 w-full">
            <Header title={"My Collections"}/>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {collection.map((collect, index) => {
                    return(
                        <Link key={index} href={`/anime/${collect.anime_mal_id}`}
                        className="relative">
                        <Image src={collect.anime_image } alt="" width={250} height={250} className="w-full"/>
                        <div className="absolute flex items-center justify-center bottom-0 w-full bg-warna-accent h-16">
                        <h5 className="text-xl text-center">{collect.anime_title}</h5>
                        </div>
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}

export default Page