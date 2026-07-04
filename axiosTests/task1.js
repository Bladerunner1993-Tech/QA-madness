import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Interceptors (bonus)
axios.interceptors.request.use((config) => {
  console.log(`➡️  ${config.method.toUpperCase()} ${config.url}`);
  return config;
});

axios.interceptors.response.use((response) => {
  console.log(`✅ ${response.status} ${response.statusText}`);
  return response;
});

// Test 1: GET all posts
async function testGetPosts() {
  console.log('\n--- Test 1: GET all posts ---');
  const response = await axios.get(`${BASE_URL}/posts`);
  console.assert(response.status === 200, 'Status should be 200');
  console.assert(Array.isArray(response.data), 'Data should be an array');
  console.assert(response.data.length === 100, 'Should have 100 posts');
  console.log('PASSED ✅');
}

// Test 2: GET single post
async function testGetSinglePost() {
  console.log('\n--- Test 2: GET single post ---');
  const response = await axios.get(`${BASE_URL}/posts/1`);
  console.assert(response.status === 200, 'Status should be 200');
  console.assert(response.data.id === 1, 'Post id should be 1');
  console.assert(response.data.userId === 1, 'userId should be 1');
  console.assert(typeof response.data.title === 'string', 'Title should be a string');
  console.assert(typeof response.data.body === 'string', 'Body should be a string');
  console.log('PASSED ✅');
}

// Test 3: GET comments for post
async function testGetComments() {
  console.log('\n--- Test 3: GET comments for post 1 ---');
  const response = await axios.get(`${BASE_URL}/posts/1/comments`);
  console.assert(response.status === 200, 'Status should be 200');
  console.assert(Array.isArray(response.data), 'Data should be an array');
  console.assert(response.data.length === 5, 'Post 1 should have 5 comments');
  console.assert(response.data[0].postId === 1, 'Comment should belong to post 1');
  console.log('PASSED ✅');
}

// Test 4: POST create new post
async function testCreatePost() {
  console.log('\n--- Test 4: POST create new post ---');
  const newPost = { title: 'QA Ninja', body: 'Testing is life', userId: 1 };
  const response = await axios.post(`${BASE_URL}/posts`, newPost);
  console.assert(response.status === 201, 'Status should be 201');
  console.assert(response.data.title === 'QA Ninja', 'Title should match');
  console.assert(response.data.body === 'Testing is life', 'Body should match');
  console.assert(response.data.userId === 1, 'userId should match');
  console.assert(response.data.id !== undefined, 'Should have an id');
  console.log('PASSED ✅');
}

// Test 5: POST create new todo
async function testCreateTodo() {
  console.log('\n--- Test 5: POST create new todo ---');
  const newTodo = { title: 'Learn Playwright', completed: false, userId: 1 };
  const response = await axios.post(`${BASE_URL}/todos`, newTodo);
  console.assert(response.status === 201, 'Status should be 201');
  console.assert(response.data.title === 'Learn Playwright', 'Title should match');
  console.assert(response.data.completed === false, 'Completed should be false');
  console.assert(response.data.userId === 1, 'userId should match');
  console.log('PASSED ✅');
}

// Run all tests
async function runTests() {
  try {
    await testGetPosts();
    await testGetSinglePost();
    await testGetComments();
    await testCreatePost();
    await testCreateTodo();
    console.log('\n🏆 ALL TESTS PASSED!');
  } catch (error) {
    console.log('\n❌ TEST FAILED:', error.message);
  }
}

runTests();