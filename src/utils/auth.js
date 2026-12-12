export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

// New: Save the role (landlord or tenant)
export const setRole = (role) => {
  localStorage.setItem('role', role);
};

export const getRole = () => {
  return localStorage.getItem('role');
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  window.location.href = '/login';
};

export const isLoggedIn = () => {
  return !!getToken();
};
