import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import * as schema from "@/lib/db/schema";
import { encrypt } from "@/lib/utils/encrypt";

function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL not set");
  const sql = neon(url);
  return drizzle(sql, { schema });
}

const db = getDb();

const authResult = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: { params: { scope: "read:user user:email repo" } },
    }),
  ],
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
    async signIn({ user, account }) {
      // After GitHub OAuth, create/update profiles row with encrypted access token
      if (account?.provider === "github" && account.access_token && user.id) {
        const existing = await db.query.profiles.findFirst({
          where: eq(schema.profiles.userId, user.id),
        });

        const profileData = {
          userId: user.id,
          githubUsername: user.name || user.email?.split("@")[0] || null,
          githubAccessToken: encrypt(account.access_token),
          email: user.email || null,
        };

        if (existing) {
          await db.update(schema.profiles).set(profileData).where(eq(schema.profiles.userId, user.id));
        } else {
          await db.insert(schema.profiles).values(profileData);
        }
      }
      return true;
    },
  },
});

export const { handlers, auth, signIn, signOut } = authResult;
