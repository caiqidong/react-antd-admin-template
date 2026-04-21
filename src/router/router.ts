import type { RouterNavigateOptions, To } from 'react-router-dom';
import { createBrowserRouter, createHashRouter } from 'react-router-dom';

import { globalConfig } from '@/config';

import { type LocationQueryRaw, stringifyQuery } from './query';
import { routes } from './routes';

function createRouterInstance() {
  const routerCreator = globalConfig.routerMode === 'hash' ? createHashRouter : createBrowserRouter;

  return routerCreator;
}

function initRouter() {
  const routerCreator = createRouterInstance();

  const reactRouter = routerCreator(routes, {
    basename: import.meta.env.VITE_BASE_URL
  });

  function resetRoutes() {
    // Static route table has no runtime patching, keep as compatibility API.
  }

  return {
    reactRouter,
    resetRoutes
  };
}

type ExtendedNavigateOptions = RouterNavigateOptions & {
  query?: LocationQueryRaw;
};

function buildPathWithQuery(path: To, query?: LocationQueryRaw): To {
  if (!query) return path;

  const pathStr = typeof path === 'string' ? path : path.pathname || '';
  const search = stringifyQuery(query);

  return `${pathStr}?${search}` as To;
}

function navigator() {
  const { reactRouter, resetRoutes } = initRouter();

  async function navigate(path: To | null, options?: RouterNavigateOptions) {
    reactRouter.navigate(path, options);
  }

  function back() {
    reactRouter.navigate(-1);
  }

  function forward() {
    reactRouter.navigate(1);
  }

  function go(delta: number) {
    reactRouter.navigate(delta);
  }

  function replace(path: To, options?: ExtendedNavigateOptions) {
    const { query, ...navigateOptions } = options || {};
    const finalPath = buildPathWithQuery(path, query);

    reactRouter.navigate(finalPath, { ...navigateOptions, replace: true });
  }

  function reload() {
    reactRouter.navigate(0);
  }

  function navigateUp() {
    reactRouter.navigate('..');
  }

  function goHome(options?: RouterNavigateOptions) {
    reactRouter.navigate(globalConfig.homePath, options);
  }

  function push(path: To, options?: ExtendedNavigateOptions) {
    const { query, ...navigateOptions } = options || {};
    const finalPath = buildPathWithQuery(path, query);

    reactRouter.navigate(finalPath, navigateOptions);
  }

  function goTo(path: To, options?: ExtendedNavigateOptions) {
    const { query, ...navigateOptions } = options || {};
    const finalPath = buildPathWithQuery(path, query);

    reactRouter.navigate(finalPath, navigateOptions);
  }

  function getLocation() {
    return reactRouter.state.location;
  }

  function getPathname() {
    return reactRouter.state.location.pathname;
  }

  function getSearch() {
    return reactRouter.state.location.search;
  }

  function getHash() {
    return reactRouter.state.location.hash;
  }

  function getState() {
    return reactRouter.state.location.state;
  }

  function canGoBack() {
    return window.history.length > 1;
  }

  return {
    back,
    canGoBack,
    forward,
    getHash,
    getLocation,
    getPathname,
    getSearch,
    getState,
    go,
    goHome,
    goTo,
    navigate,
    navigateUp,
    push,
    reactRouter,
    reload,
    replace,
    resetRoutes
  };
}

export const router = navigator();

export type RouterContextType = Awaited<ReturnType<typeof navigator>>;
