import { useContext } from 'react';

import { RouterContext } from '@/components/providers/RouterContext';
import { router, type RouterContextType } from '../router';

export function useRouter(): RouterContextType {
  const navigator = useContext(RouterContext);

  return navigator ?? router;
}
