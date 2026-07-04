import axios from 'axios';

// Task 1: request to wrong URL
export async function fetchBadUrl() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/invalid-endpoint-123');
    return response.data;
  } catch (error) {
    throw new Error(`Request failed with status ${error.response?.status || 'unknown'}: ${error.message}`);
  }
}

// Task 2: request with custom headers and params
export async function fetchWithHeadersAndParams(headers, params) {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
    headers,
    params
  });
  return response;
}