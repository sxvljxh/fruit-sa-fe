import { getToken, setToken, removeToken } from './auth';
import { refreshToken } from './authService';

const apiClient = async (url, options = {}) => {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Token might be expired, try to refresh it
    const newToken = await refreshToken();
    if (newToken) {
      setToken(newToken);
      headers['Authorization'] = `Bearer ${newToken}`;
      return fetch(url, {
        ...options,
        headers,
      });
    } else {
      // If refresh token fails, log out the user
      removeToken();
      window.location.href = '/login';
    }
  }

  return response;
};

export default apiClient;
