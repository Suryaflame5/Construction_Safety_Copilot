import axios from 'react';
import { useStore } from '../store/useStore';
import axiosInstance from 'axios';

const client = axiosInstance.create({
  baseURL: '/api',
});

client.interceptors.request.use((config) => {
  const token = useStore.getState().token;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default client;
