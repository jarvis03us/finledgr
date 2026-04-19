import { createContext, useContext, PropsWithChildren } from 'react';
import { Session } from '@supabase/supabase-js';

const SessionContext = createContext<Session | null>(null);

export function useSession() {
  return useContext(SessionContext);
}

export function SessionProvider({
  session,
  children,
}: PropsWithChildren<{ session: Session | null }>) {
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
}
