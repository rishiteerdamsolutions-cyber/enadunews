import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        const { default: dbConnect } = await import("./db");
        const { default: User } = await import("@/models/User");
        await dbConnect();
        const existing = await User.findOne({ email: user.email });
        if (!existing) {
          await User.create({
            name: user.name || user.email,
            email: user.email,
            google_id: account.providerAccountId,
            image: user.image ?? undefined,
            role: "reader",
            status: "approved",
          });
        } else {
          await User.updateOne(
            { email: user.email },
            {
              $set: {
                name: user.name || existing.name,
                image: user.image ?? existing.image ?? undefined,
                google_id: account.providerAccountId,
                updated_at: new Date(),
              },
            }
          );
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const { default: dbConnect } = await import("./db");
        const { default: User } = await import("@/models/User");
        await dbConnect();
        const dbUser = await User.findOne({ email: user.email });
        if (dbUser) {
          token.id = dbUser._id.toString();
          token.email = dbUser.email;
          token.role = dbUser.role;
          token.status = dbUser.status;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { status?: string }).status = token.status as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
});
