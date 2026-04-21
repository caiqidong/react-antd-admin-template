import { localStg } from '@/utils/common/storage';

import type { RequestInstanceState } from './type';

export function getAuthorization() {
  const token = localStg.get('token');
  const Authorization = token ? `Bearer ${token}` : null;

  return Authorization;
}

export function getBackendErrorMessage(data: unknown, fallback: string) {
  if (!data || typeof data !== 'object') {
    return fallback;
  }

  const record = data as Record<string, unknown>;

  const message = record.message;
  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  const msg = record.msg;
  if (typeof msg === 'string' && msg.trim()) {
    return msg;
  }

  const errorMessage = record.errorMessage;
  if (typeof errorMessage === 'string' && errorMessage.trim()) {
    return errorMessage;
  }

  return fallback;
}

export function showErrorMsg(state: RequestInstanceState, message: string) {
  if (!state.errMsgStack?.length) {
    state.errMsgStack = [];
  }

  const isExist = state.errMsgStack.includes(message);

  if (!isExist) {
    state.errMsgStack.push(message);

    window.$message?.error({
      content: message,
      onClose: () => {
        state.errMsgStack = state.errMsgStack.filter(msg => msg !== message);

        setTimeout(() => {
          state.errMsgStack = [];
        }, 5000);
      }
    });
  }
}
