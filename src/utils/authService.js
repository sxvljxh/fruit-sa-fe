import { setToken, getRefreshToken, setRefreshToken, removeToken } from './auth';

export const refreshToken = async () => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  const response = await fetch('/api/auth/refresh-token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (response.ok) {
    const data = await response.json();
    setToken(data.token);
    setRefreshToken(data.refreshToken);
    return data.token;
  } else {
    removeToken();
    return null;
  }
};
