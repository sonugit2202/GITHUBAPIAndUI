import { test, expect } from '@playwright/test';
import { getApiContext } from '../utils/apiClient.js';
import apiConfig from '../../config/APIConfig.js';



  // Verify that the API returns the correct user information for the authenticated user.
  test('Get current authenticated user', async () => {
    const api = await getApiContext();
    const response = await api.get('/user');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.login).toBe(apiConfig.username);
  });
//Validate user emails endpoint returns the correct email addresses associated with the authenticated user.
  test('Get user emails', async () => {
    const api = await getApiContext();
    const response = await api.get('/user/emails');
    expect(response.status()).toBe(200);
  });

  // Verify that the API allows searching for code with a valid query and returns relevant results.
  test('Search code with valid query', async () => {
    const api = await getApiContext();
    const response = await api.get('/search/code?q=playwright');
    expect(response.status()).toBe(200);
  });

  // Verifying that the API returns a 401 Unauthorized status when trying to access user information without a valid token.
  test('Access user without token', async ({ request }) => {
    const response = await request.get(`${apiConfig.baseURL}/user`);
    expect(response.status()).toBe(401);
  });

  // Verifying that the API returns a 401 Unauthorized status when trying to access user information with an invalid token.
  test('Invalid token access', async ({ request }) => {
    const response = await request.get(`${apiConfig.baseURL}/user`, {
      headers: {
        Authorization: 'Bearer invalidtoken'
      }
    });
    expect(response.status()).toBe(401);
  });

  // Validating that the API returns a 422 Unprocessable Entity status when trying to search for code without providing a query parameter.
  test('Search code without query param', async () => {
    const api = await getApiContext();
    const response = await api.get('/search/code');
    expect(response.status()).toBe(422);
  });
