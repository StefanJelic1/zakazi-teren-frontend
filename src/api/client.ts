import axios from 'axios';

// Promeni ovo u punu adresu tvog backend servera
const API_BASE_URL = 'http://localhost:5000/api/v1';

export const authClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});