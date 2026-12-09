import React, { createContext, useContext, useEffect, useState } from 'react';
import { API_BASE_URL } from '../services/apiClient';

interface SiteContentContextValue {
  contentMap: Record<string, any>;
  isLoaded: boolean;
}

const CACHE_KEY = 'edupye_site_cms_cache';

const SiteContentContext = createContext<SiteContentContextValue>({
  contentMap: {},
  isLoaded: false,
});

function isPlainObject(val: unknown): val is Record<string, any> {
  return Boolean(val && typeof val === 'object' && !Array.isArray(val));
}

function deepMerge<T>(fallback: T, override: any): T {
  if (override === undefined || override === null) return fallback;
  if (Array.isArray(fallback)) {
    return (Array.isArray(override) && override.length > 0 ? override : fallback) as unknown as T;
  }
  if (isPlainObject(fallback) && isPlainObject(override)) {
    const result: Record<string, any> = { ...fallback };
    for (const key of Object.keys(override)) {
      const ovVal = override[key];
      if (ovVal === undefined || ovVal === null || ovVal === '') continue;
      result[key] =
        key in result ? deepMerge(result[key], ovVal) : ovVal;
    }
    return result as T;
  }
  return (override !== '' ? override : fallback) as T;
}

export function resolveCmsAssetUrl(url?: string): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('/images/')
  ) {
    return url;
  }
  const hostBase = API_BASE_URL.replace(/\/api\/?$/, '');
  return `${hostBase}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contentMap, setContentMap] = useState<Record<string, any>>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      return cached ? JSON.parse(cached) : {};
    } catch {
      return {};
    }
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/cms/public`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json?.success || !json?.content) return;
        setContentMap(json.content);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(json.content));
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Silent fallback to built-in component defaults
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContentContext.Provider value={{ contentMap, isLoaded }}>
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent<T>(sectionKey: string, fallbackData: T): T {
  const { contentMap } = useContext(SiteContentContext);
  const override = contentMap?.[sectionKey];
  if (!override) return fallbackData;
  return deepMerge(fallbackData, override);
}
