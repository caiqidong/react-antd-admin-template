import type { RequestInstance } from '@react-antd-admin-template/axios';
import { BACKEND_ERROR_CODE } from '@react-antd-admin-template/axios';
import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';

import { getIsManualLogoutInProgress } from '@/features/auth/logoutState';
import { router } from '@/router/index.ts';
import { $t } from '@/locales';

import { getBackendErrorMessage, showErrorMsg } from './shared';
import type { RequestInstanceState } from './type';

/** - 后端错误处理 */
export async function backEndFail(
  response: AxiosResponse<App.Service.Response<unknown>, any>,
  _instance: AxiosInstance,
  request: RequestInstance<RequestInstanceState>
) {
  if (getIsManualLogoutInProgress()) {
    return null;
  }

  const responseCode = String(response.data.code);
  const backendErrorMessage = getBackendErrorMessage(response.data, '');

  function handleLogout() {
    const location = router.reactRouter.state.location;
    const fullPath = location.pathname + location.search + location.hash;
    router.push('/login-out', { query: { redirect: fullPath } });
  }

  function logoutAndCleanup() {
    handleLogout();
    window.removeEventListener('beforeunload', handleLogout);

    request.state.errMsgStack = request.state.errMsgStack.filter(msg => msg !== backendErrorMessage);
  }

  // when the backend response code is in `logoutCodes`, it means the user will be logged out and redirected to login page
  const logoutCodes = import.meta.env.VITE_SERVICE_LOGOUT_CODES?.split(',') || [];
  if (logoutCodes.includes(responseCode)) {
    handleLogout();
    return null;
  }

  // when the backend response code is in `modalLogoutCodes`, it means the user will be logged out by displaying a modal
  const modalLogoutCodes = import.meta.env.VITE_SERVICE_MODAL_LOGOUT_CODES?.split(',') || [];
  if (modalLogoutCodes.includes(responseCode) && !request.state.errMsgStack?.includes(backendErrorMessage)) {
    request.state.errMsgStack = [...(request.state.errMsgStack || []), backendErrorMessage];

    // prevent the user from refreshing the page
    window.addEventListener('beforeunload', handleLogout);

    window.$modal?.error({
      afterClose() {
        logoutAndCleanup();
      },
      content: backendErrorMessage,
      keyboard: false,
      maskClosable: false,
      okText: $t('common.confirm'),
      onOk() {
        logoutAndCleanup();
      },
      title: $t('common.error')
    });

    return null;
  }

  // refresh-token logic removed: expired token now follows logout flow directly
  const expiredTokenCodes = import.meta.env.VITE_SERVICE_EXPIRED_TOKEN_CODES?.split(',') || [];
  if (expiredTokenCodes.includes(responseCode)) {
    handleLogout();
    return null;
  }

  return null;
}

/** - 网络错误处理 */
export function handleError(
  error: AxiosError<App.Service.Response<unknown>, any>,
  request: RequestInstance<RequestInstanceState>
) {
  if (getIsManualLogoutInProgress()) {
    return;
  }

  if (error.message === 'REQUEST_BLOCKED_DURING_MANUAL_LOGOUT') {
    return;
  }

  // when the request is fail, you can show error message

  let message = error.message;
  let backendErrorCode = '';

  // get backend error message and code
  if (error.code === BACKEND_ERROR_CODE) {
    message = getBackendErrorMessage(error.response?.data, message);
    backendErrorCode = String(error.response?.data?.code || '');
  }

  // the error message is displayed in the modal
  const modalLogoutCodes = import.meta.env.VITE_SERVICE_MODAL_LOGOUT_CODES?.split(',') || [];
  if (modalLogoutCodes.includes(backendErrorCode)) {
    return;
  }

  // when the token is expired, refresh token and retry request, so no need to show error message
  const expiredTokenCodes = import.meta.env.VITE_SERVICE_EXPIRED_TOKEN_CODES?.split(',') || [];
  if (expiredTokenCodes.includes(backendErrorCode)) {
    return;
  }

  showErrorMsg(request.state, message);
}
