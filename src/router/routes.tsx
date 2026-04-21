import { Navigate, type RouteObject } from 'react-router-dom';

import AppLayout from '../components/layouts/AppLayout';
import BlankLayout from '../components/layouts/BlankLayout';
import ForbiddenPage from '../pages/forbidden';
import HomePage from '../pages/home';
import LoginPage from '../pages/login';
import NotFoundPage from '../pages/not-found';
import ProfilePage from '../pages/profile';
import { GuestOnlyRoute, ProtectedRoute } from './guard';

export const routes: RouteObject[] = [
  {
    element: <BlankLayout />,
    children: [
      {
        path: '/login',
        element: (
          <GuestOnlyRoute>
            <LoginPage />
          </GuestOnlyRoute>
        )
      },
      {
        path: '/403',
        element: <ForbiddenPage />
      }
    ]
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate replace to="/home" />
      },
      {
        path: 'home',
        element: <HomePage />
      },
      {
        path: 'profile',
        element: <ProfilePage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];
