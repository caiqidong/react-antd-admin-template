import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface InitialStateType {
  cacheRoutes: string[];
  removeCacheKey: string[] | string | null;
  routeHomePath: string;
}

interface RouteActions {
  addCacheRoutes: (key: string) => void;
  resetRouteStore: () => void;
  setCacheRoutes: (routes: string[]) => void;
  setHomePath: (path: string) => void;
  setRemoveCacheKey: (key: InitialStateType['removeCacheKey']) => void;
}

export type RouteStoreState = InitialStateType & RouteActions;

type RouteSelectorState = RouteStoreState | { route: RouteStoreState };

function getRouteState(state: RouteSelectorState): RouteStoreState {
  if ('route' in state) {
    return state.route;
  }

  return state;
}

const initialState: InitialStateType = {
  /** - 需要进行缓存的页面 */
  cacheRoutes: [],
  /** - 需要删除的缓存页面 */
  removeCacheKey: null,
  /** - 首页路由 */
  routeHomePath: import.meta.env.VITE_ROUTE_HOME
};

export const useRouteStore = create<RouteStoreState, [['zustand/devtools', never]]>(
  devtools(
    set => ({
      ...initialState,
      addCacheRoutes: key => {
        set(state => ({ cacheRoutes: [...state.cacheRoutes, key] }));
      },
      resetRouteStore: () => {
        set(initialState);
      },
      setCacheRoutes: routes => {
        set({ cacheRoutes: routes });
      },
      setHomePath: path => {
        set({ routeHomePath: path });
      },
      setRemoveCacheKey: key => {
        set({ removeCacheKey: key });
      }
    }),
    {
      enabled: import.meta.env.DEV,
      name: 'route-store'
    }
  )
);

export const addCacheRoutes = (key: string) => useRouteStore.getState().addCacheRoutes(key);
export const resetRouteStore = () => useRouteStore.getState().resetRouteStore();
export const setCacheRoutes = (routes: string[]) => useRouteStore.getState().setCacheRoutes(routes);
export const setHomePath = (path: string) => useRouteStore.getState().setHomePath(path);
export const setRemoveCacheKey = (key: InitialStateType['removeCacheKey']) =>
  useRouteStore.getState().setRemoveCacheKey(key);

export const selectCacheRoutes = (state: RouteSelectorState) => getRouteState(state).cacheRoutes;
export const selectRemoveCacheKey = (state: RouteSelectorState) => getRouteState(state).removeCacheKey;
export const selectRouteHomePath = (state: RouteSelectorState) => getRouteState(state).routeHomePath;
