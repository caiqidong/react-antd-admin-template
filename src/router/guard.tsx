import { Navigate, useLocation } from 'react-router-dom';

import { useAuthStore } from '../store/authStore';

type Props = {
  children: React.ReactNode;
};

export function ProtectedRoute({ children }: Props) {
  const token = useAuthStore(state => state.token);
  const location = useLocation();

  if (!token) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}${location.hash}`);

    return <Navigate replace to={`/login?redirect=${redirect}`} />;
  }

  return <>{children}</>;
}

export function GuestOnlyRoute({ children }: Props) {
  const token = useAuthStore(state => state.token);

  if (token) {
    return <Navigate replace to="/home" />;
  }

  return <>{children}</>;
}
