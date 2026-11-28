
import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"

export async function proxy(request) {
    const token = await getToken({
        req: request,
        secret: process.env.AUTH_SECRET,
    })

    if (!token) {
        const loginUrl = new URL("/", request.url)
        return NextResponse.redirect(loginUrl)
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/user/:path*"],
}
