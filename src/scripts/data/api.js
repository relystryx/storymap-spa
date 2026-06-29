import CONFIG from '../config';
import { getAccessToken } from '../utils/auth';

const ENDPOINTS = {
  REGISTER: `${CONFIG.BASE_URL}/register`,
  LOGIN: `${CONFIG.BASE_URL}/login`,
  STORIES: `${CONFIG.BASE_URL}/stories`,
  STORY_DETAIL: (id) => `${CONFIG.BASE_URL}/stories/${id}`,
};

// Single fetch wrapper for the whole app. The Story API always answers with
// `{ error, message, ... }`, so failures are normalized into thrown Errors and
// callers only ever deal with resolved data. Network layer stays DOM-free.
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Gagal terhubung ke server. Periksa koneksi internet Anda.');
  }

  let responseJson;
  try {
    responseJson = await response.json();
  } catch {
    throw new Error('Respons server tidak valid.');
  }

  if (!response.ok || responseJson.error) {
    throw new Error(responseJson.message || 'Terjadi kesalahan pada server.');
  }

  return responseJson;
}

function authHeader() {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function registerUser({ name, email, password }) {
  return request(ENDPOINTS.REGISTER, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
}

export async function loginUser({ email, password }) {
  const responseJson = await request(ENDPOINTS.LOGIN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  return responseJson.loginResult;
}

export async function getStories({ page = 1, size = 20, location = 0 } = {}) {
  const params = new URLSearchParams({ page, size, location });
  const responseJson = await request(`${ENDPOINTS.STORIES}?${params}`, {
    headers: { ...authHeader() },
  });

  return responseJson.listStory;
}

export async function getStoryDetail(id) {
  const responseJson = await request(ENDPOINTS.STORY_DETAIL(id), {
    headers: { ...authHeader() },
  });

  return responseJson.story;
}

export async function addStory({ description, photo, lat, lon }) {
  // multipart/form-data is required by POST /stories for the photo upload.
  const formData = new FormData();
  formData.append('description', description);
  formData.append('photo', photo);

  if (typeof lat === 'number' && typeof lon === 'number') {
    formData.append('lat', lat);
    formData.append('lon', lon);
  }

  return request(ENDPOINTS.STORIES, {
    method: 'POST',
    headers: { ...authHeader() },
    body: formData,
  });
}
