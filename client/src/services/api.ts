import axios from 'axios';
import { DiscogsSearchResponse, DiscogsReleaseDetail } from '../types/discogs';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const searchReleases = async (
  query: string,
  type: string = 'release',
  page: number = 1
): Promise<DiscogsSearchResponse> => {
  const response = await api.get('/search', {
    params: { q: query, type, page },
  });
  return response.data;
};

export const getReleaseDetail = async (id: number): Promise<DiscogsReleaseDetail> => {
  const response = await api.get(`/release/${id}`);
  return response.data;
};

export const getMasterRelease = async (id: number): Promise<any> => {
  const response = await api.get(`/master/${id}`);
  return response.data;
};

export default api;


