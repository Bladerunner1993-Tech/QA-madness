import { jest } from '@jest/globals';
import axios from 'axios';
import { fetchBadUrl, fetchWithHeadersAndParams } from './api.js';

// Task 1: Test error handling for bad URL
describe('Task 1: Error Handling', () => {
  test('should throw error for invalid URL', async () => {
    await expect(fetchBadUrl()).rejects.toThrow('Request failed with status 404');
  });

  test('error message should contain status info', async () => {
    try {
      await fetchBadUrl();
    } catch (error) {
      expect(error.message).toContain('404');
      expect(error).toBeInstanceOf(Error);
    }
  });
});

// Task 2: Test headers and params
describe('Task 2: Headers and Params', () => {
  test('should include custom headers in request', async () => {
    const headers = { 'X-Custom-Header': 'QA-Ninja' };
    const params = { userId: 1 };
    const response = await fetchWithHeadersAndParams(headers, params);

    expect(response.status).toBe(200);
    expect(response.config.headers['X-Custom-Header']).toBe('QA-Ninja');
  });

  test('should include params in request', async () => {
    const headers = {};
    const params = { userId: 1 };
    const response = await fetchWithHeadersAndParams(headers, params);

    expect(response.status).toBe(200);
    expect(response.config.params).toEqual({ userId: 1 });
    expect(Array.isArray(response.data)).toBe(true);
    response.data.forEach(post => {
      expect(post.userId).toBe(1);
    });
  });
});

// Task 3: Mocking Axios
describe('Task 3: Mocking Axios', () => {
  let mockedAxios;

  beforeEach(() => {
    mockedAxios = jest.spyOn(axios, 'get');
  });

  afterEach(() => {
    mockedAxios.mockRestore();
  });

  test('should handle successful mocked request', async () => {
    const mockData = { id: 1, title: 'Mocked Post' };
    mockedAxios.mockResolvedValue({ status: 200, data: mockData });

    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status).toBe(200);
    expect(response.data).toEqual(mockData);
    expect(mockedAxios).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts/1');
  });

  test('should handle failed mocked request', async () => {
    mockedAxios.mockRejectedValue({
      response: { status: 500, data: { error: 'Server Error' } }
    });

    try {
      await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    } catch (error) {
      expect(error.response.status).toBe(500);
      expect(error.response.data.error).toBe('Server Error');
    }
  });

  test('should handle network error', async () => {
    mockedAxios.mockRejectedValue(new Error('Network Error'));

    await expect(
      axios.get('https://jsonplaceholder.typicode.com/posts/1')
    ).rejects.toThrow('Network Error');
  });
});