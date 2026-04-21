import { request } from '../request';

/**
 * Login
 *
 * @param params Login parameters
 */
export function fetchLogin(params: Api.Auth.LoginParams) {
  return request<Api.Auth.LoginResponse>({
    data: params,
    method: 'post',
    url: '/api/login'
  });
}

/**
 * Logout
 *
 * @param params Logout parameters
 */
export function fetchLogout() {
  return request<Promise<void>>({
    method: 'post',
    url: '/api/loginout'
  });
}

/** Get user info */
export function fetchGetUserInfo() {
  return request<Api.Auth.UserInfo>({ url: '/api/userinfo' }).then((data: Api.Auth.UserInfo) => ({
    ...data,
    buttons: data.buttons ?? [],
    roles: data.roles ?? []
  }));
}
