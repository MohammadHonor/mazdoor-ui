import axios from 'axios';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const user = await axios({
            method: 'POST',
            url: 'http://127.0.0.1:8000/mazdoor-api/v1/user/login',
            data: {
              username: credentials?.email,
              password: credentials?.password,
            },
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          });
          if (user) {
            // console.log('user data', user.data);
            return user.data;
          }
          return null;
        } catch (error) {
          console.log(error);
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 2 * 60 * 60,
  },
  pages: {
    signIn: '/home',
    error: '/error',
  },
  callbacks: {
    jwt({ token, user }) {
      console.log('user', user);
      if (user) {
        token.id = user.id ?? '';
        token.username = user.name ?? '';
        token.email = user.email ?? '';
        token.access_token = user.access_token ?? null;
      }
      return token;
    },
    session({ session, token }) {
      if (token && session.user) {
        session.user.id = typeof token.id === 'string' ? token.id : '';
        session.user.name = typeof token.username === 'string' ? token.username : session.user.name;
        session.user.email = typeof token.email === 'string' ? token.email : session.user.email;
        session.access_token = typeof token.access_token === 'string' ? token.access_token : null;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: false,
};
