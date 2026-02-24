import { request } from '@playwright/test';
import apiConfig from '../../config/apiConfig.js';

export async function getApiContext() {
  return await request.newContext({
    baseURL: apiConfig.baseURL,
    extraHTTPHeaders: {
      Authorization: `Bearer ${apiConfig.token}`,
      Accept: 'application/vnd.github+json'
    }
  });
}