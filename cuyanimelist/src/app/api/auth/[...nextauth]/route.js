import NextAuth from "next-auth";
import Github from "next-auth/providers/github";

export const authOption = {
    providers: [
        Github({
            clientId: process.env.AUTH_GITHUB_ID,
            clientSecret: process.env.AUTH_GITHUB_SECRET
        })
    ],
    secret: process.env.AUTH_SECRET
}

const handler = NextAuth(authOption)

export { handler as GET, handler as POST } 