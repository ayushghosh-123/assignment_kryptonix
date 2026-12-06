import axios, { type AxiosRequestConfig } from 'axios';

let unauthorizedHandler: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: (() => void) | null): void => {
  unauthorizedHandler = handler;
};

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  skipAuthRedirect?: boolean;
}

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  timeout: 15000,
});

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        status: 0,
        message: 'Network error. Please check your connection and server availability.',
        isNetworkError: true,
      });
    }

    const { status, data } = error.response;
    const message = data?.message || 'An unexpected error occurred.';
    const config = error.config as CustomAxiosRequestConfig | undefined;

    if (status === 401 && unauthorizedHandler && !config?.skipAuthRedirect) {
      unauthorizedHandler();
    }

    return Promise.reject({
      status,
      message,
      isAuthError: status === 401,
      isForbidden: status === 403,
      isNetworkError: false,
    });
  }
);

const api = {
  get: <T>(url: string, config?: CustomAxiosRequestConfig) =>
    axiosInstance.get<unknown, T>(url, config),
  post: <T>(url: string, data?: unknown, config?: CustomAxiosRequestConfig) =>
    axiosInstance.post<unknown, T>(url, data, config),
  put: <T>(url: string, data?: unknown, config?: CustomAxiosRequestConfig) =>
    axiosInstance.put<unknown, T>(url, data, config),
  patch: <T>(url: string, data?: unknown, config?: CustomAxiosRequestConfig) =>
    axiosInstance.patch<unknown, T>(url, data, config),
  delete: <T>(url: string, config?: CustomAxiosRequestConfig) =>
    axiosInstance.delete<unknown, T>(url, config),
};

export default api;
