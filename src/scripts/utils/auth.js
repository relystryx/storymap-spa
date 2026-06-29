// Centralized access-token and user-name handling. Persisted in localStorage so
// the session survives a hard refresh (in-app navigation never reloads).

const ACCESS_TOKEN_KEY = 'STORY_APP_ACCESS_TOKEN';
const USER_NAME_KEY = 'STORY_APP_USER_NAME';

export function putAccessToken(token) {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function getAccessToken() {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  return token && token !== 'null' && token !== 'undefined' ? token : null;
}

export function removeAccessToken() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(USER_NAME_KEY);
}

export function putUserName(name) {
  localStorage.setItem(USER_NAME_KEY, name);
}

export function getUserName() {
  return localStorage.getItem(USER_NAME_KEY) || 'Pengguna';
}

export function isLoggedIn() {
  return Boolean(getAccessToken());
}
