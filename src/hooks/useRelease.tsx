import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { LINKS, REPO } from '@/lib/site';

export type Installer = 'macArm' | 'macIntel' | 'win';

type Release = {
  tag: string;
  url: string;
  installers: Record<Installer, string | undefined>;
};

const RELEASE_API = `https://api.github.com/repos/${new URL(REPO).pathname.slice(1)}/releases/latest`;
const ReleaseContext = createContext<Release | null>(null);

async function getLatestRelease(signal: AbortSignal): Promise<Release | null> {
  const response = await fetch(RELEASE_API, { cache: 'no-cache', signal });
  if (!response.ok) return null;

  const data: { tag_name?: unknown; assets?: unknown } | null = await response.json();
  const tag = data?.tag_name;
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+(?:\+[\w.-]+)?$/.test(tag)) return null;

  const assets: { name?: unknown; state?: unknown; browser_download_url?: unknown }[] =
    Array.isArray(data?.assets) ? data.assets : [];
  const installer = (suffix: string) => {
    const name = `Glider_${tag.slice(1)}_${suffix}`;
    const url = `${LINKS.releases}/download/${tag}/${name}`;
    if (assets.some((asset) => asset?.name === name && asset.state === 'uploaded' && asset.browser_download_url === url)) {
      return url;
    }
  };

  return {
    tag,
    url: `${LINKS.releases}/tag/${tag}`,
    installers: {
      macArm: installer('aarch64.dmg'),
      macIntel: installer('x64.dmg'),
      win: installer('x64-setup.exe'),
    },
  };
}

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<Release | null>(null);

  useEffect(() => {
    const request = new AbortController();
    void getLatestRelease(request.signal).then((latest) => {
      if (!request.signal.aborted) setRelease(latest);
    }).catch(() => {
      // GitHub’s latest-release page stays available if the API request fails.
    });
    return () => request.abort();
  }, []);

  return <ReleaseContext.Provider value={release}>{children}</ReleaseContext.Provider>;
}

export function useRelease() {
  return useContext(ReleaseContext);
}
