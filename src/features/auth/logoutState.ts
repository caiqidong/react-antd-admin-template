let isManualLogoutInProgress = false;

export function startManualLogout() {
  isManualLogoutInProgress = true;
}

export function stopManualLogout() {
  isManualLogoutInProgress = false;
}

export function getIsManualLogoutInProgress() {
  return isManualLogoutInProgress;
}
