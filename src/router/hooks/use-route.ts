import { useMemo } from 'react';
import type { Params, UIMatch } from 'react-router-dom';
import { useLocation, useMatches, useOutletContext, useRouteError } from 'react-router-dom';

import { parseQuery } from '../query';

export type RouteState<
  T = unknown,
  Q extends Record<string, string> | null = Record<string, string>,
  P extends Params<string> = Params<string>
> = {
  data: T | undefined;
  error: Error | null;
  fullPath: string;
  handle: unknown;
  hash: string;
  id: string;
  matched: UIMatch[];
  params: P;
  pathname: string;
  query: Q;
  search: string;
};

function getCatchAllParam(str: string | undefined) {
  if (!str) return null;
  const match = str.match(/\[\.\.\.(\w+)\]/);
  return match ? match[1] : null;
}

function getParams(
  params: Record<string, string> | undefined,
  id: string
): Record<string, string | string[]> | undefined {
  if (!params?.['*']) return params;

  const lastName = id.split('_').at(-1);
  const catchAllParam = getCatchAllParam(lastName);
  if (catchAllParam) {
    return { [catchAllParam]: params['*'].split('/') };
  }
  return params;
}

export function useRoute<
  T = unknown,
  Q extends Record<string, string> | null = Record<string, string>,
  P extends Params<string> = Params<string>
>() {
  const matches = useMatches();

  const currentRoute = (matches.at(-1) || null) as UIMatch<T> | null;

  const { hash, pathname, search } = useLocation();

  const fullPath = pathname + search + hash;

  const query = parseQuery(search) as Q;

  const error = useRouteError() as Error | null;

  return useMemo(() => {
    const id = currentRoute?.id || '';
    const rawParams = (currentRoute?.params || {}) as Record<string, string>;

    return {
      data: currentRoute?.data,
      error,
      fullPath,
      handle: currentRoute?.handle,
      hash,
      id,
      matched: matches,
      params: getParams(rawParams, id) as P,
      pathname,
      query,
      search
    } as RouteState<T, Q, P>;
  }, [currentRoute, error, fullPath, hash, matches, pathname, query, search]);
}

export function usePreviousRoute<T = unknown>() {
  return useOutletContext<T>();
}
