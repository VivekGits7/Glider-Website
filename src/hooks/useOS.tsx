import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { detectOS, type OS } from '@/lib/site';

// OS context
const OSContext = createContext<{ os: OS; setOS: (os: OS) => void }>({ os: 'mac', setOS: () => {} });

// OS provider
export function OSProvider({ children }: { children: ReactNode }) {
  const [os, setOS] = useState<OS>(detectOS);
  const value = useMemo(() => ({ os, setOS }), [os]);
  return <OSContext value={value}>{children}</OSContext>;
}

// Read current OS
export function useOS() {
  return useContext(OSContext);
}
