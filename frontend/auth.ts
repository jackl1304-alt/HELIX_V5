import type { NextAuthOptions } from "next-auth";
import type { OAuthConfig } from "next-auth/providers/oauth";
import AzureAD from "next-auth/providers/azure-ad";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureSsoUser, roleForUser } from "@/lib/sso";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export type SsoProvider = { id: string; label: string };

type OidcProfile = {
  sub: string;
  name?: string;
  email?: string;
  preferred_username?: string;
};

function filled(...values: Array<string | undefined>): boolean {
  return values.every((value) => Boolean(value?.trim()));
}

export function configuredSsoProviders(): SsoProvider[] {
  const providers: SsoProvider[] = [];
  if (filled(process.env.AZURE_AD_CLIENT_ID, process.env.AZURE_AD_CLIENT_SECRET, process.env.AZURE_AD_TENANT_ID)) {
    providers.push({ id: "azure-ad", label: "Microsoft Entra ID" });
  }
  if (filled(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET)) {
    providers.push({ id: "google", label: "Google" });
  }
  if (filled(process.env.OIDC_CLIENT_ID, process.env.OIDC_CLIENT_SECRET, process.env.OIDC_ISSUER)) {
    providers.push({ id: "oidc", label: process.env.OIDC_NAME?.trim() || "Enterprise-IdP" });
  }
  return providers;
}

function enterpriseOidc(): OAuthConfig<OidcProfile> {
  const issuer = process.env.OIDC_ISSUER!.trim().replace(/\/$/, "");
  return {
    id: "oidc",
    name: process.env.OIDC_NAME?.trim() || "Enterprise-IdP",
    type: "oauth",
    wellKnown: `${issuer}/.well-known/openid-configuration`,
    clientId: process.env.OIDC_CLIENT_ID,
    clientSecret: process.env.OIDC_CLIENT_SECRET,
    authorization: { params: { scope: "openid email profile" } },
    idToken: true,
    checks: ["pkce", "state"],
    profile(profile) {
      const email = profile.email ?? (profile.preferred_username?.includes("@") ? profile.preferred_username : undefined);
      return { id: profile.sub, name: profile.name ?? email ?? profile.sub, email };
    },
  };
}

function oauthProviders() {
  const providers: NextAuthOptions["providers"] = [];
  if (filled(process.env.AZURE_AD_CLIENT_ID, process.env.AZURE_AD_CLIENT_SECRET, process.env.AZURE_AD_TENANT_ID)) {
    providers.push(
      AzureAD({
        clientId: process.env.AZURE_AD_CLIENT_ID!,
        clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
        tenantId: process.env.AZURE_AD_TENANT_ID!,
      }),
    );
  }
  if (filled(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET)) {
    providers.push(
      Google({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      }),
    );
  }
  if (filled(process.env.OIDC_CLIENT_ID, process.env.OIDC_CLIENT_SECRET, process.env.OIDC_ISSUER)) {
    providers.push(enterpriseOidc());
  }
  return providers;
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "E-Mail und Passwort",
      credentials: {
        email: { label: "E-Mail", type: "email" },
        password: { label: "Passwort", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const email = parsed.data.email.toLowerCase();
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user?.passwordHash) return null;
        const matches = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!matches) return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: await roleForUser(user.id),
        };
      },
    }),
    ...oauthProviders(),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!account || account.provider === "credentials") return true;
      if (!user.email) return false;
      await ensureSsoUser(user.email, user.name);
      return true;
    },
    async jwt({ token, user, account }) {
      if (account && account.provider !== "credentials" && user?.email) {
        const saved = await ensureSsoUser(user.email, user.name);
        token.sub = saved.id;
        token.role = saved.role;
        token.email = saved.email;
      } else if (user) {
        token.sub = user.id;
        token.role = user.role;
      } else if (token.sub) {
        token.role = await roleForUser(token.sub);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = typeof token.role === "string" ? token.role : "VIEWER";
      }
      return session;
    },
  },
};
