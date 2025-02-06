import { removeToken } from './auth';

const logout = () => {
  removeToken();
  window.location.href = '/login';
};

export default logout;
