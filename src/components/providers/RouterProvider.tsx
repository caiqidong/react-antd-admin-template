import { RouterProvider as Provider } from 'react-router-dom';

import { router } from '@/router';
import { RouterContext } from './RouterContext';

export const RouterProvider = () => {
  return (
    <RouterContext.Provider value={router}>
      <Provider router={router.reactRouter} />
    </RouterContext.Provider>
  );
};
