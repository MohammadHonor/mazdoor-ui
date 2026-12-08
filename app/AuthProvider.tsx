'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';

type AuthProviderProps = {
  readonly children: React.ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider
    // refetchOnWindowFocus={false}
    // refetchInterval={0}
    >
      {children}
    </SessionProvider>
  );
}
