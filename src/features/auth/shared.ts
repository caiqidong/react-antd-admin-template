import { localStg } from '@/utils/common/storage';

/** Get token */
export function getToken() {
  return localStg.get('token') || '';
}

/** Get user info */
export function getUserInfo() {
  const emptyInfo: Api.Auth.UserInfo = {
    avatar: '',
    buttons: [],
    createBy: '',
    createTime: '',
    email: '',
    id: 0,
    loginDate: '',
    loginIp: '',
    nickname: '',
    phone: '',
    remark: '',
    roles: [],
    status: '0',
    updateBy: '',
    updateTime: null,
    username: ''
  };
  const userInfo = localStg.get('userInfo') || emptyInfo;

  userInfo.buttons ??= [];
  userInfo.roles ??= [];

  return userInfo;
}

export function getUserRoles(userInfo?: Api.Auth.UserInfo | null) {
  return userInfo?.roles ?? [];
}

export function getUserButtons(userInfo?: Api.Auth.UserInfo | null) {
  return userInfo?.buttons ?? [];
}

export function getUserId(userInfo?: Api.Auth.UserInfo | null) {
  return String(userInfo?.id ?? '');
}

export function getUserDisplayName(userInfo?: Api.Auth.UserInfo | null) {
  return userInfo?.nickname || userInfo?.username || '';
}

/** Clear auth storage */
export function clearAuthStorage() {
  localStg.remove('token');
  localStg.remove('refreshToken');
  localStg.remove('userInfo');
}
