import { useLoading } from '@/hooks/common';

import { globalConfig } from '@/config';
import { router, useRouter } from '@/router/index.ts';
import { useLogin, useUserInfo } from '@/service/hooks';
import { queryClient } from '@/service/queryClient';
import { store } from '@/store';
import { getIsLogin, resetAuth as resetAuthAction, setToken } from '@/store/authStore';
import { resetRouteStore } from '@/store/routeStore';
import { clearTabs } from '@/store/tabStore';
import { localStg } from '@/utils/common/storage';

import { stopManualLogout } from './logoutState';
import { clearAuthStorage, getUserButtons, getUserDisplayName, getUserId, getUserRoles } from './shared';

const { VITE_AUTH_ROUTE_MODE, VITE_STATIC_SUPER_ROLE } = import.meta.env;

export function useAuth() {
  const { data } = useUserInfo();

  const isLogin = useAppSelector(getIsLogin);

  const roles = getUserRoles(data);

  const isStaticSuper = VITE_AUTH_ROUTE_MODE === 'static' && roles.includes(VITE_STATIC_SUPER_ROLE);

  function hasAuth(codes: string | string[]) {
    if (!isLogin || !data) {
      return false;
    }

    if (typeof codes === 'string') {
      return getUserButtons(data).includes(codes);
    }

    return codes.some(code => getUserButtons(data).includes(code));
  }

  return {
    hasAuth,
    isStaticSuper
  };
}

export function useInitAuth() {
  const { endLoading, loading, startLoading } = useLoading();

  const [searchParams] = useSearchParams();

  const { mutate: login } = useLogin();

  const { refetch: refetchUserInfo } = useUserInfo();

  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const { replace } = useRouter();

  const redirectUrl = searchParams.get('redirect');

  async function toLogin(params: Api.Auth.LoginParams, redirect = true) {
    if (loading) return;

    stopManualLogout();

    startLoading();

    login(params, {
      onError: _error => {
        endLoading();
      },
      onSuccess: async data => {
        localStg.set('token', data.token);

        localStg.set('refreshToken', data.refreshToken);

        const { data: info, error } = await refetchUserInfo();

        if (!error && info) {
          const previousUserId = localStg.get('previousUserId');

          localStg.set('userInfo', info);

          dispatch(setToken(data.token));

          if (previousUserId !== getUserId(info) || !previousUserId) {
            localStg.remove('globalTabs');

            replace(globalConfig.homePath);
          } else if (redirect) {
            if (redirectUrl) {
              replace(redirectUrl);
            } else {
              replace(globalConfig.homePath);
            }
          }

          window.$notification?.success({
            description: t('page.login.common.welcomeBack', { userName: getUserDisplayName(info) }),
            message: t('page.login.common.loginSuccess')
          });
        } else {
          endLoading();
        }
      }
    });
  }

  return {
    loading,
    toLogin
  };
}

/**
 * Reset auth - 重置认证状态（可直接调用的函数版本）
 *
 * 清除认证信息、标签页、路由缓存，并跳转到登录页
 */
export function resetAuth() {
  // 清除认证存储
  clearAuthStorage();

  // 重置认证状态
  store.dispatch(resetAuthAction());

  // 清除标签页
  store.dispatch(clearTabs());

  // 重置路由存储
  store.dispatch(resetRouteStore());

  // 退出登录后清理上一用户标记，确保重新登录默认落首页
  localStg.remove('previousUserId');

  // 重置路由
  router.resetRoutes();

  // 清除标签页缓存
  localStg.remove('globalTabs');

  // 清除查询缓存
  queryClient.clear();

  const location = router.reactRouter.state.location;

  const fullPath = location.pathname + location.search + location.hash;
  // 获取当前路径
  const currentPath = location.pathname + location.search;
  const isLoginPage = currentPath.includes('/login');

  // 如果不是登录页，跳转到登录页并带上 redirect 参数
  if (!isLoginPage) {
    router.push('/login', { query: { redirect: fullPath }, replace: true });
  } else {
    router.replace('/login');
  }
}
