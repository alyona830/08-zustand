import axios from 'axios';

const token = process.env.NEXT_PUBLIC_API_TOKEN;

export const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: token ? { Authorization: `Bearer ${token}` } : undefined,
});
