export const setAuthToken = (token) => {
  localStorage.setItem('zomato_token', token);
};

export const getAuthToken = () => {
  return localStorage.getItem('zomato_token');
};

export const setUser = (user) => {
  localStorage.setItem('zomato_user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('zomato_user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const clearAuth = () => {
  localStorage.removeItem('zomato_token');
  localStorage.removeItem('zomato_user');
};

export const isTokenExpired = () => {
  const token = getAuthToken();
  if (!token) return true;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};
